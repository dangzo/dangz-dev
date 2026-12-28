import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { E2E_CUSTOM_TOOL_ICON } from '../../test-support/e2e/page-copy-fixtures';

async function expectTitleLines(title: Locator, lines: string[]) {
  await expect(title).toBeVisible();

  const renderedLines = (await title.innerText()).split('\n').map((line) => line.trim().toLowerCase()).filter(Boolean);

  expect(renderedLines).toEqual(lines.map((line) => line.toLowerCase()));
}

test.describe('Published page copy', () => {
  test.skip(process.env.E2E_PAGE_COPY !== 'true', 'Requires the published page copy fixture.');

  test('uses the shared title on Home and About, and renders authored Home copy beside the featured article', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto('/');

    await expectTitleLines(page.locator('p').filter({ hasText: 'Software engineering' }), ['Software engineering', 'Product and frontend']);
    await expectTitleLines(page.getByRole('heading', { level: 1, name: /Build software/ }), ['Build software', 'for real people']);
    await expect(page.locator('strong').getByText('Build thoughtful interfaces.', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Read the portfolio notes' })).toHaveAttribute('href', 'https://example.com/portfolio');

    const heroParagraphs = page.locator('p').filter({ hasText: /Build thoughtful interfaces\.|Read the portfolio notes/ });
    await expect(heroParagraphs).toHaveCount(2);
    const paragraphGap = await heroParagraphs.evaluateAll(([first, second]) => (
      second.getBoundingClientRect().top - first.getBoundingClientRect().bottom
    ));
    expect(paragraphGap).toBeCloseTo(16, 0);

    await expect(page.getByText('Get in touch about a frontend project.')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Fixture post 2', exact: true })).toBeVisible();

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

    await page.goto('/about');
    await expectTitleLines(page.locator('p').filter({ hasText: 'Software engineering' }), ['Software engineering', 'Product and frontend']);
    await expect(page.locator('strong').getByText('I build useful products.', { exact: true })).toBeVisible();
  });

  test('preserves the published order and rich text of About sections and shows local, custom, and missing icons', async ({ page }) => {
    await page.route(E2E_CUSTOM_TOOL_ICON, (route) => route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" fill="blue"/></svg>',
    }));

    await page.goto('/about');

    const workflow = page.locator('#how-i-work');
    await expect(workflow.getByRole('heading', { level: 3 })).toHaveText([
      'Test with readers', 'Prototype together', 'Publish and revisit', 'Learn from feedback',
    ]);
    await expect(workflow.locator('em')).toHaveText('Watch for confusion.');

    const teamwork = page.getByRole('region', { name: 'Teamwork & Ownership' });
    await expect(teamwork.locator('em')).toHaveText('I make time to pair with teammates.');

    const menuToggle = page.getByText('On this page', { exact: true });
    if (await menuToggle.isVisible()) {
      await menuToggle.click();
    }

    const shortcuts = page.getByRole('navigation', { name: 'About sections' });
    await shortcuts.getByRole('link', { name: 'Career history' }).click();
    await expect(page).toHaveURL(/#journey$/);

    const experience = page.locator('#journey');
    await expect(experience.getByRole('heading', { level: 2, name: 'Career history' })).toBeVisible();
    await expect(experience.getByRole('heading', { level: 3 })).toHaveText([
      'Interface Engineer', 'Platform Engineer',
    ]);
    await expect(experience.getByText('Northstar', { exact: true })).toBeVisible();
    await expect(experience.getByText('Ridge', { exact: true })).toBeVisible();
    await expect(experience.getByText(/Late 2026\s*[-–—]\s*Present/i)).toBeVisible();
    await expect(experience.getByText('Interaction design')).toBeVisible();
    await expect(experience.getByText('Earlier roles', { exact: true })).toHaveCount(0);
    await expect(experience.locator('strong')).toHaveText('Built an interface library.');

    const expertise = page.getByRole('region', { name: 'Engineering expertise' });
    await expect(expertise.getByRole('heading', { level: 3 })).toHaveText(['Design', 'Engineering']);
    await expect(expertise.getByRole('paragraph')).toHaveText([
      'Prototype interactions with readers.', 'Build and maintain a shared interface library.',
    ]);
    const sketchbook = expertise.getByRole('listitem').filter({ has: page.getByText('Sketchbook', { exact: true }) }).last();
    const customIcon = sketchbook.locator('img');
    await customIcon.scrollIntoViewIfNeeded();
    await expect(customIcon).toHaveAttribute('src', E2E_CUSTOM_TOOL_ICON);
    await expect.poll(() => customIcon.evaluate((image) => image instanceof HTMLImageElement && image.naturalWidth)).toBe(48);

    const reactTool = expertise.getByRole('listitem').filter({ has: page.getByText('React', { exact: true }) }).last();
    await expect(reactTool.locator('img')).toHaveAttribute('src', '/icons/react.svg');
    const internalTool = expertise.getByRole('listitem').filter({ has: page.getByText('Internal Toolkit', { exact: true }) }).last();
    await expect(internalTool).toBeVisible();
    await expect(internalTool.locator('img')).toHaveCount(0);

    await expect(page.locator('#beyond em')).toHaveText('I also restore old bicycles.');
  });
});
