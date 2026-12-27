import { Box, Button, Inline, Stack, Text } from '@sanity/ui';
import { useEffect, useRef, useState } from 'react';
import { PatchEvent, set, useClient, useFormValue, type InputProps } from 'sanity';
import { getLocalToolIcon } from '../../src/data/toolIcons';

const catalog = 'https://api.iconify.design';
const simpleIconId = /^simple-icons:([a-z0-9-]+)$/;

type IconLookup =
  | { status: 'idle' }
  | { status: 'searching' }
  | { status: 'results'; icons: string[] }
  | { status: 'saving' }
  | { status: 'error'; message: string };

export function ToolIconInput(props: Readonly<InputProps>) {
  const parentPath = props.path.slice(0, -1);
  const name = useFormValue([...parentPath, 'name']);
  const asset = useFormValue([...props.path, 'asset', '_ref']);
  const toolName = typeof name === 'string' ? name.trim() : '';

  return (
    <Stack gap={3}>
      {props.renderDefault(props)}
      {!props.readOnly && (
        <CatalogLookup
          key={JSON.stringify([toolName, asset])}
          name={toolName}
          bundledIcon={asset ? undefined : getLocalToolIcon(toolName)}
          onSelect={(id) => props.onChange(PatchEvent.from(set({
            _type: 'image',
            asset: { _type: 'reference', _ref: id },
          })))}
        />
      )}
    </Stack>
  );
}

function CatalogLookup({ name, bundledIcon, onSelect }: Readonly<{
  name: string;
  bundledIcon: string | undefined;
  onSelect: (id: string) => void;
}>) {
  const [lookup, setLookup] = useState<IconLookup>({ status: 'idle' });
  const request = useRef<AbortController | null>(null);
  const client = useClient({ apiVersion: '2025-02-19' });
  const busy = lookup.status === 'searching' || lookup.status === 'saving';

  useEffect(() => () => request.current?.abort(), []);

  async function findIcons() {
    const controller = new AbortController();
    request.current?.abort();
    request.current = controller;
    setLookup({ status: 'searching' });

    try {
      const url = new URL('/search', catalog);
      url.search = new URLSearchParams({ query: name, prefixes: 'simple-icons', limit: '32' }).toString();
      const response = await fetch(url, { signal: controller.signal });

      if (!response.ok) {
        throw new Error('Icon search failed.');
      }

      const result = await response.json() as { icons?: unknown };
      if (!Array.isArray(result.icons)) {
        throw new Error('Invalid icon search response.');
      }

      const icons = result.icons
        .filter((id): id is string => typeof id === 'string' && simpleIconId.test(id))
        .slice(0, 12);
      if (!controller.signal.aborted) {
        setLookup({ status: 'results', icons });
      }
    } catch {
      if (!controller.signal.aborted) {
        setLookup({ status: 'error', message: 'Could not search for icons. Try again or upload an image.' });
      }
    }
  }

  async function importIcon(iconId: string) {
    const slug = simpleIconId.exec(iconId)?.[1];
    if (!slug) {
      return;
    }

    const controller = new AbortController();
    request.current?.abort();
    request.current = controller;
    setLookup({ status: 'saving' });

    try {
      const url = `${catalog}/simple-icons/${slug}.svg`;
      const response = await fetch(url, { signal: controller.signal });

      if (!response.ok || response.headers.get('content-type')?.split(';')[0] !== 'image/svg+xml') {
        throw new Error('Icon download failed.');
      }

      const body = await response.blob();
      if (controller.signal.aborted) {
        return;
      }

      const image = await client.assets.upload('image', body, {
        filename: `${slug}.svg`,
        contentType: 'image/svg+xml',
        source: { id: iconId, name: 'Simple Icons', url },
      });

      if (!controller.signal.aborted) {
        setLookup({ status: 'idle' });
        onSelect(image._id);
      }
    } catch {
      if (!controller.signal.aborted) {
        setLookup({ status: 'error', message: 'Could not import this icon. Try again or upload an image.' });
      }
    }
  }

  return (
    <Stack gap={3}>
      {bundledIcon && (
        <Text muted size={1}>
          Bundled icon: {bundledIcon}. Choose another icon to override it.
        </Text>
      )}
      <Inline>
        <Button
          type="button"
          text="Find icon"
          mode="ghost"
          disabled={!name || busy}
          onClick={findIcons}
        />
      </Inline>
      {busy && (
        <Text role="status" size={1}>
          {lookup.status === 'searching' ? 'Searching Simple Icons…' : 'Importing icon…'}
        </Text>
      )}
      {lookup.status === 'error' && <Text role="alert" size={1}>{lookup.message}</Text>}
      {lookup.status === 'results' && (
        lookup.icons.length
          ? (
            <Inline gap={2}>
              {lookup.icons.map((id) => {
                const slug = id.slice('simple-icons:'.length);

                return (
                  <Button
                    key={id}
                    type="button"
                    aria-label={`Import ${slug} icon`}
                    icon={
                      <Box
                        as="img"
                        src={`${catalog}/simple-icons/${slug}.svg`}
                        alt=""
                        style={{ width: 20, height: 20 }}
                      />
                    }
                    text={slug}
                    mode="ghost"
                    onClick={() => importIcon(id)}
                  />
                );
              })}
            </Inline>
          )
          : (
            <Text muted role="status" size={1}>No matching icon. You can upload an image instead.</Text>
          )
      )}
    </Stack>
  );
}
