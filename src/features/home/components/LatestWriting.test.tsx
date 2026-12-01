import { render, screen, within } from '@testing-library/react';
import { featuredPost } from '@/features/home/data/featuredPost';
import LatestWriting from './LatestWriting';
import { getPostList } from '@/features/blog/api/queries/posts';

vi.mock('@/features/blog/api/queries/posts', () => ({ getPostList: vi.fn() }));

describe('LatestWriting', () => {
  it('offers a blog link when the CMS request fails', async () => {
    vi.mocked(getPostList).mockRejectedValue(new Error('CMS unavailable'));

    render(await LatestWriting());

    expect(screen.getByRole('link', { name: 'Visit the blog' })).toHaveAttribute('href', '/blog');
    expect(screen.getByText(/latest articles couldn’t load/i)).toBeVisible();
  });

  it('reserves the featured post for its own section and fills all four grid slots', async () => {
    const otherPosts = [1, 2, 3, 4].map((number) => ({
      _id: `post-${number}`,
      _type: 'post' as const,
      _createdAt: '2025-01-01',
      _updatedAt: '2025-01-01',
      _rev: '1',
      title: `Post ${number}`,
      slug: { _type: 'slug' as const, current: `post-${number}` },
      tags: [],
      primaryTopic: null,
      keywords: [],
      reactions: [],
    }));
    const [firstPost] = otherPosts;

    vi.mocked(getPostList).mockResolvedValue([
      {
        ...firstPost,
        _id: featuredPost.id,
        title: featuredPost.title,
        slug: { ...firstPost.slug, current: featuredPost.slug },
      },
      ...otherPosts,
    ]);

    render(await LatestWriting());

    expect(getPostList).toHaveBeenCalledWith({ pageSize: 5 });
    expect(screen.getAllByRole('article').map((card) => within(card).getByRole('heading').textContent))
      .toEqual(otherPosts.map((post) => post.title));
  });

  it('shows a useful empty state instead of an empty grid', async () => {
    vi.mocked(getPostList).mockResolvedValue([]);

    render(await LatestWriting());

    expect(screen.getByText('New writing is on its way. Come back soon.')).toBeVisible();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });
});
