import { expect, test } from '@playwright/test';

test.describe('About Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/about');
  });

  test('main heading and intro CTA section', async ({ page }) => {
    const introSection = page.locator('section', {
      has: page.getByRole('heading', { level: 1, name: /hi, i[’']m daniele/i }),
    }).first();

    await expect(introSection.getByRole('heading', { level: 1, name: /hi, i[’']m daniele/i })).toBeVisible();
    await expect(introSection.getByText('Senior Software Engineer · AI-native', { exact: true })).toBeVisible();
    await expect(introSection.getByText('AI-native software engineering', { exact: true })).toBeVisible();

    const resumeBtn = introSection.getByRole('link', { name: /download my resume/i });
    await expect(resumeBtn).toBeVisible();
    await expect(resumeBtn).toHaveAttribute('href', /Daniele-Gazzelloni-Resume-\d{4}\.pdf$/);
    await expect(resumeBtn).toHaveAttribute('download', '');

    const connectLinkedInBtn = introSection.getByRole('link', { name: /connect on linkedin/i });
    await expect(connectLinkedInBtn).toBeVisible();
    await expect(connectLinkedInBtn).toHaveAttribute('href', /linkedin\.com/i);
  });

  test('mobile section shortcuts bring the destination into view', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const shortcuts = page.getByRole('navigation', { name: 'About sections' });
    await expect(shortcuts).toBeHidden();
    await page.getByText('On this page', { exact: true }).click();

    const sectionNames = [
      'Engineering expertise', 'Experience', 'Teamwork & Ownership', 'How I work', 'Beyond the stack', 'Let’s talk',
    ];
    await expect(shortcuts.getByRole('link')).toHaveText(sectionNames);
    await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveText(sectionNames);

    await shortcuts.getByRole('link', { name: 'How I work' }).click();
    await expect(page).toHaveURL(/#how-i-work$/);
    const workflow = page.locator('#how-i-work');
    await expect(workflow.getByRole('heading', { level: 2, name: 'How I work' })).toBeInViewport();
    await expect(workflow.getByRole('heading', { level: 3 })).toHaveText([
      'Get the full picture', 'Build and refine', 'Test and verify',
    ]);

    await shortcuts.getByRole('link', { name: 'Let’s talk' }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator('#contact').getByRole('link', { name: 'Email me' })).toBeInViewport();
  });

  test('sections share the page frame and a 240px left column from 1024px', async ({ page }) => {
    // The shortcut scrolls smoothly; positions read mid-scroll would not be comparable.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.getByRole('navigation', { name: 'About sections' }).getByRole('link', { name: 'Teamwork & Ownership' }).click();
    await expect(page).toHaveURL(/#teamwork-and-ownership$/);

    const intro = page.locator('section', { has: page.getByRole('heading', { level: 1 }) });
    const teamwork = page.getByRole('region', { name: 'Teamwork & Ownership' });
    const beyond = page.getByRole('region', { name: 'Beyond the stack' });
    const experience = page.getByRole('region', { name: 'Experience' });
    const experienceRows = experience.getByRole('list');
    await expect(teamwork.getByRole('heading', { level: 2, name: 'Teamwork & Ownership' })).toBeInViewport();

    const expertise = page.getByRole('region', { name: 'Engineering expertise' });
    const expertiseHeading = expertise.getByRole('heading', { level: 2, name: 'Engineering expertise' });
    const domains = expertise.getByRole('list').first();
    const workflow = page.getByRole('region', { name: 'How I work' }).getByRole('list');
    const firstRole = experienceRows.getByRole('listitem').first();
    const columnCount = (element: Element) => getComputedStyle(element).gridTemplateColumns.split(' ').length;

    for (const [width, frameWidth, introWidth, columns, cards] of [
      [1280, 1152, 768, 3, 3],
      [768, 720, 720, 1, 2],
      [390, 358, 358, 1, 1],
    ]) {
      await page.setViewportSize({ width, height: 900 });
      const frameX = (width - frameWidth) / 2;
      const introParagraph = intro.getByRole('paragraph').nth(1);
      const introBounds = await introParagraph.boundingBox();
      expect(introBounds?.x).toBe(frameX);
      expect(introBounds?.width).toBe(introWidth);
      expect((await expertiseHeading.boundingBox())?.x).toBe(frameX);
      await expect.poll(() => workflow.evaluate(columnCount)).toBe(columns);
      await expect.poll(() => domains.evaluate(columnCount)).toBe(cards);

      const experienceBounds = await experienceRows.boundingBox();
      expect(experienceBounds?.x).toBe(frameX);
      expect(experienceBounds?.width).toBe(frameWidth);

      const titleBounds = await firstRole.getByRole('heading', { level: 3 }).boundingBox();
      const companyBounds = await firstRole.getByText('Cycloid', { exact: true }).boundingBox();
      expect(companyBounds?.x).toBe(frameX);

      if (width >= 1024) {
        expect(titleBounds?.x).toBe(frameX + 288);
        expect(companyBounds?.y).toBe(titleBounds?.y);
      } else {
        expect(titleBounds?.x).toBe(frameX);
        expect(companyBounds?.y).toBeGreaterThan(titleBounds?.y ?? Number.POSITIVE_INFINITY);
      }

      const introFontSize = await introParagraph.evaluate((paragraph) => getComputedStyle(paragraph).fontSize);

      for (const section of [teamwork, beyond]) {
        const heading = await section.getByRole('heading', { level: 2 }).boundingBox();
        const paragraph = section.getByRole('paragraph').first();
        const bounds = await paragraph.boundingBox();

        expect(heading?.x).toBe(frameX);

        if (width >= 1024) {
          expect(bounds?.x).toBe(frameX + 288);
          expect(bounds?.width).toBe(768);
        } else {
          expect(bounds?.x).toBe(frameX);
          expect(bounds?.width).toBe(frameWidth);
          expect(bounds?.y).toBeGreaterThan((heading?.y ?? 0) + (heading?.height ?? Number.POSITIVE_INFINITY));
        }

        await expect(paragraph).toHaveCSS('font-size', introFontSize);
      }
    }
  });

  for (const width of [1280, 1440]) {
    test(`header and page content share left and right edges at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });

      for (const locator of [page.locator('header').first(), page.getByRole('main').locator('article')]) {
        const bounds = await locator.boundingBox();

        expect(bounds?.x).toBe((width - 1152) / 2);
        expect(bounds?.width).toBe(1152);
      }
    });
  }

  test('the expertise shortcut supports keyboard navigation on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const menuToggle = page.getByText('On this page', { exact: true });
    await menuToggle.scrollIntoViewIfNeeded();
    await menuToggle.focus();
    await menuToggle.press('Enter');

    const shortcut = page.getByRole('navigation', { name: 'About sections' })
      .getByRole('link', { name: 'Engineering expertise' });
    await shortcut.scrollIntoViewIfNeeded();
    await shortcut.focus();
    await shortcut.press('Enter');

    const expertise = page.getByRole('region', { name: 'Engineering expertise' });
    await expect(page).toHaveURL(/#engineering-expertise$/);
    await expect(expertise).toBeFocused();
    await expect(expertise.getByRole('heading', { level: 2 })).toBeInViewport();
  });

  test('engineering expertise presents six domains with supporting technologies', async ({ page }) => {
    const expertise = page.getByRole('region', { name: 'Engineering expertise' });
    await expect(expertise.getByRole('heading', { level: 2 })).toHaveText('Engineering expertise');
    await expect(expertise.getByRole('heading', { level: 3 })).toHaveText([
      'Agentic engineering', 'Frontend architecture', 'Product & UI/UX',
      'Full-stack & integrations', 'Quality & performance', 'Engineering productivity',
    ]);
    await expect(expertise.getByRole('paragraph')).toHaveCount(6);

    const technologyLists = expertise.getByRole('list', { name: 'Technologies' });
    const expectedTechnologies = [
      ['Claude Code', 'Codex', 'MCP'],
      ['TypeScript', 'Vue', 'Nuxt', 'React', 'Next.js', 'TanStack Query'],
      ['Figma', 'Storybook', 'Tailwind CSS'],
      ['Node.js', 'GraphQL', 'OpenAPI', 'PostgreSQL', 'WebSocket'],
      ['Vitest', 'Playwright', 'Lighthouse', 'Sentry'],
      ['GitHub Actions', 'Docker', 'Vite'],
    ];

    for (const [index, technologies] of expectedTechnologies.entries()) {
      await expect(technologyLists.nth(index).getByRole('listitem')).toHaveText(technologies);
      await expect(technologyLists.nth(index).locator('img')).toHaveCount(technologies.length);
    }
  });

  test('expertise cards share one height and line up their technologies', async ({ page }) => {
    const technologyLists = page.getByRole('region', { name: 'Engineering expertise' })
      .getByRole('list', { name: 'Technologies' });

    for (const width of [768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const cards = await technologyLists.evaluateAll((lists) => lists.map((list) => {
        const card = list.parentElement!.getBoundingClientRect();

        return { height: card.height, technologiesY: list.getBoundingClientRect().y - card.y };
      }));

      for (const { height, technologiesY } of cards) {
        expect(Math.abs(height - cards[0].height)).toBeLessThan(1);
        expect(Math.abs(technologiesY - cards[0].technologiesY)).toBeLessThan(1);
      }
    }
  });

  for (const fragment of ['engineering-expertise', 'tools']) {
    test(`direct links to #${fragment} reach Engineering expertise`, async ({ page }) => {
      await page.goto(`/about#${fragment}`);
      await expect(page.getByRole('heading', { level: 2, name: 'Engineering expertise' })).toBeInViewport();
    });
  }

  test('experience timeline and résumé download', async ({ page }) => {
    const journeySection = page.locator('section', {
      has: page.getByRole('heading', { level: 2, name: 'Experience' }),
    }).first();

    await expect(journeySection.getByRole('heading', { level: 2, name: 'Experience' })).toBeVisible();

    const resumeBtn = journeySection.getByRole('link', { name: /download my resume/i });
    await expect(resumeBtn).toBeVisible();
    await expect(resumeBtn).toHaveAttribute('href', /Daniele-Gazzelloni-Resume-2027\.pdf$/);

    await expect(journeySection.getByRole('heading', { level: 3, name: /senior frontend engineer/i }).first()).toBeVisible();
    const earlierToggle = journeySection.getByText('Earlier roles', { exact: true });
    await expect(earlierToggle).toBeVisible();
    await expect(journeySection.getByRole('heading', { level: 3 })).toHaveCount(4);
    await expect(journeySection.getByRole('heading', { level: 3, name: /senior frontend developer/i })).toBeVisible();

    await expect(journeySection.getByText(/apr 2023 - aug 2025/i)).toBeVisible();
    const cycloidCard = journeySection.getByRole('listitem').filter({
      has: page.getByRole('heading', { level: 3, name: /senior software engineer/i }),
    });
    await expect(cycloidCard.getByRole('heading', { level: 3 })).toBeVisible();
    await expect(cycloidCard.getByRole('paragraph')).toHaveText([
      'Cycloid',
      'Jul 2026 - present',
      'I rejoined Cycloid to support its existing product and help build its next-generation platform. My role here involves product decisions, UI/UX, and full-stack feature delivery.',
      'I help define specs, engineer harness and context, and build reusable skills and guardrails. I coordinate parallel development, review implementations, test functionality and usability, and improve engineering processes and CI/CD performance.',
      'We work with Vue 3, Nuxt 4, TypeScript and Node.js in an AI-native environment, using Claude Code and Codex daily.',
    ]);
    await expect(journeySection.getByText('dangz.dev', { exact: true })).toBeVisible();

    await earlierToggle.scrollIntoViewIfNeeded();
    await earlierToggle.focus();
    await earlierToggle.press('Enter');
    await expect(journeySection.getByRole('heading', { level: 3 })).toHaveCount(7);
    await expect(journeySection.getByRole('heading', { level: 3, name: /full-stack developer/i }).first()).toBeVisible();
    await expect(journeySection.getByRole('heading', { level: 3, name: /earlier roles/i })).toBeVisible();
  });

  test('beyond the stack section', async ({ page }) => {
    const beyondSection = page.locator('section', {
      has: page.getByRole('heading', { level: 2, name: /beyond the stack/i }),
    }).first();

    await expect(beyondSection.getByRole('heading', { level: 2, name: /beyond the stack/i })).toBeVisible();
    await expect(beyondSection.getByText(/university of rome/i)).toBeVisible();
    await expect(beyondSection.getByText(/pascal/i)).toBeVisible();
    await expect(beyondSection.getByText(/basic/i)).toBeVisible();
    await expect(beyondSection.getByText(/linux and open source/i)).toBeVisible();
    await expect(beyondSection.getByText(/i'm fluent in/i)).toBeVisible();
    await expect(beyondSection.locator('strong').filter({ hasText: /^English$/ })).toBeVisible();
    await expect(beyondSection.locator('strong').filter({ hasText: /^Spanish$/ })).toBeVisible();
    await expect(beyondSection.locator('strong').filter({ hasText: /^Italian$/ })).toBeVisible();
  });

  test('contact section offers email and profile links', async ({ page }) => {
    const letsTalkSection = page.locator('#contact');
    await expect(letsTalkSection.getByRole('heading', { level: 2, name: 'Let’s talk' })).toBeVisible();

    const emailBtn = letsTalkSection.getByRole('link', { name: /email me/i });
    await expect(emailBtn).toBeVisible();
    await expect(emailBtn).toHaveAttribute('href', /mailto:/i);

    const linkedInBtn = letsTalkSection.getByRole('link', { name: /connect on linkedin/i });
    await expect(linkedInBtn).toBeVisible();
    await expect(linkedInBtn).toHaveAttribute('href', /linkedin\.com/i);

    const githubBtn = letsTalkSection.getByRole('link', { name: /view github/i });
    await expect(githubBtn).toBeVisible();
    await expect(githubBtn).toHaveAttribute('href', /github\.com/i);
  });
});

for (const theme of ['light', 'dark'] as const) {
  test(`expertise fits mobile and desktop in ${theme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.addInitScript((initialTheme) => localStorage.setItem('theme', initialTheme), theme);
    await page.goto('/about#engineering-expertise');

    const expertise = page.getByRole('region', { name: 'Engineering expertise' });
    const domains = expertise.getByRole('list').first();
    await expect(page.locator('html')).toHaveClass(new RegExp(`\\b${theme}\\b`));

    for (const [width, columns] of [[320, 1], [768, 2], [1280, 3]]) {
      await page.setViewportSize({ width, height: 900 });
      await expect.poll(() => domains.evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(' ').length))
        .toBe(columns);
      expect(await expertise.evaluate((section) => section.scrollWidth)).toBeLessThanOrEqual(
        await expertise.evaluate((section) => section.clientWidth),
      );
    }
  });
}
