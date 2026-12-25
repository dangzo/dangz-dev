import { render, screen } from '@testing-library/react';
import TagChip from './TagChip';

vi.mock('next/link', () => import('@/tests/unit/mocks/nextLink'));

describe('TagChip', () => {
  it('renders the topic display name and its canonical archive link', () => {
    render(<TagChip _id="topic-ai" displayName="AI-Native Software Engineering" slug={{ current: 'ai-native-software-engineering' }} description="Working with coding agents." />);

    const link = screen.getByRole('link', { name: 'AI-Native Software Engineering' });
    expect(link).toHaveAttribute('href', '/blog/topics/ai-native-software-engineering');
    expect(link).not.toHaveClass('uppercase');
  });
});
