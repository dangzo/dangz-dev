import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { InputProps } from 'sanity';
import { ToolIconInput } from './ToolIconInput';

const studio = vi.hoisted(() => ({ formValue: vi.fn(), upload: vi.fn() }));

vi.mock('sanity', () => ({
  useFormValue: studio.formValue,
  useClient: () => ({ assets: { upload: studio.upload } }),
  PatchEvent: { from: (patch: unknown) => patch },
  set: (value: unknown) => ({ type: 'set', value }),
}));

vi.mock('@sanity/ui', async () => {
  const ui = await import('../test-support/mockUi');

  return {
    ...ui,
    Inline: ui.Stack,
    Button: ({ text, 'aria-label': label, ...props }: Readonly<{
      text: string;
      'aria-label'?: string;
      disabled?: boolean;
      onClick: () => void;
    }>) => <button aria-label={label} {...props}>{text}</button>,
  };
});

const searchResponse = () => Response.json({
  icons: ['simple-icons:rust', 'unrelated:rust', 'simple-icons:../rust'],
});

const iconResponse = () => new Response('<svg xmlns="http://www.w3.org/2000/svg"></svg>', {
  headers: { 'content-type': 'image/svg+xml' },
});

let name: string;
let asset: string | undefined;
const fetchCatalog = vi.fn<typeof fetch>();
const onChange = vi.fn();
const inputProps = {
  path: ['engineeringExpertise', 'domains', { _key: 'system' }, 'technologies', { _key: 'rust' }, 'icon'],
  onChange,
  renderDefault: () => <button>Upload image</button>,
} as unknown as InputProps;

beforeEach(() => {
  name = 'Rust';
  asset = 'previous-image';
  vi.stubGlobal('fetch', fetchCatalog.mockReset());
  studio.upload.mockReset();
  onChange.mockReset();
  studio.formValue.mockImplementation((path: unknown[]) => {
    if (path.at(-1) === 'name') {
      return name;
    }

    return path.at(-1) === '_ref' ? asset : undefined;
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Technology icon editor', () => {
  it('keeps the normal upload and identifies the bundled icon for known names', () => {
    name = 'Next.js';
    asset = undefined;
    const view = render(<ToolIconInput {...inputProps} />);

    expect(screen.getByRole('button', { name: 'Upload image' })).toBeVisible();
    expect(screen.getByText('Bundled icon: nextjs. Choose another icon to override it.')).toBeVisible();
    expect(fetchCatalog).not.toHaveBeenCalled();

    asset = 'custom-image';
    view.rerender(<ToolIconInput {...inputProps} />);
    expect(screen.queryByText(/Bundled icon: nextjs/)).not.toBeInTheDocument();
  });

  it('imports a selected catalog result as a Sanity asset', async () => {
    fetchCatalog.mockResolvedValueOnce(searchResponse()).mockResolvedValueOnce(iconResponse());
    studio.upload.mockResolvedValueOnce({ _id: 'image-imported' });
    render(<ToolIconInput {...inputProps} />);

    fireEvent.click(screen.getByRole('button', { name: 'Find icon' }));
    const result = await screen.findByRole('button', { name: 'Import rust icon' });
    expect(screen.getAllByRole('button', { name: /Import/ })).toHaveLength(1);
    fireEvent.click(result);
    await waitFor(() => expect(onChange).toHaveBeenCalled());

    expect(studio.upload).toHaveBeenCalledWith(
      'image',
      expect.any(Blob),
      expect.objectContaining({ filename: 'rust.svg' }),
    );
    expect(onChange).toHaveBeenCalledWith({
      type: 'set',
      value: { _type: 'image', asset: { _type: 'reference', _ref: 'image-imported' } },
    });
  });

  it('keeps the existing image when asset import fails', async () => {
    fetchCatalog.mockResolvedValueOnce(searchResponse()).mockResolvedValueOnce(iconResponse());
    studio.upload.mockRejectedValueOnce(new Error('Upload failed'));
    render(<ToolIconInput {...inputProps} />);

    fireEvent.click(screen.getByRole('button', { name: 'Find icon' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Import rust icon' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not import this icon');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('preserves a replacement upload when an older catalog import finishes later', async () => {
    fetchCatalog.mockResolvedValueOnce(searchResponse()).mockResolvedValueOnce(iconResponse());
    const upload = Promise.withResolvers<{ _id: string }>();
    studio.upload.mockReturnValueOnce(upload.promise);
    const view = render(<ToolIconInput {...inputProps} />);

    fireEvent.click(screen.getByRole('button', { name: 'Find icon' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Import rust icon' }));
    expect(await screen.findByRole('status')).toHaveTextContent('Importing icon');

    asset = 'new-custom-image';
    view.rerender(<ToolIconInput {...inputProps} />);
    await act(async () => upload.resolve({ _id: 'superseded-catalog-image' }));

    expect(onChange).not.toHaveBeenCalled();
  });
});
