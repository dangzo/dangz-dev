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
    await expect(shortcuts.getByRole('link')).toHaveText([
      'How I work', 'Experience', 'Selected tools', 'Beyond the stack', 'Let’s talk',
    ]);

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

  test('selected tools include product development, testing, and coding agents', async ({ page }) => {
    const toolsSection = page.locator('#tools');
    await expect(toolsSection.getByRole('heading', { level: 2, name: 'Selected tools' })).toBeVisible();

    await expect(toolsSection.getByRole('heading', { level: 3 })).toHaveText([
      'Product & UI', 'Across the stack', 'Quality', 'Coding agents',
    ]);
    await expect(toolsSection.getByRole('listitem').filter({ hasText: 'Coding agents' }).getByRole('listitem')).toHaveText([
      'Claude Code', 'Codex',
    ]);
  });

  test('experience timeline and résumé download', async ({ page }) => {
    const journeySection = page.locator('section', {
      has: page.getByRole('heading', { level: 2, name: 'Experience' }),
    }).first();

    await expect(journeySection.getByRole('heading', { level: 2, name: 'Experience' })).toBeVisible();

    const resumeBtn = journeySection.getByRole('link', { name: /download my resume/i });
    await expect(resumeBtn).toBeVisible();
    await expect(resumeBtn).toHaveAttribute('href', /Daniele-Gazzelloni-Resume-2027\.pdf$/);

    await expect(journeySection.getByRole('heading', { level: 3, name: /senior frontend engineer/i }).first()).toBeVisible();
    await expect(journeySection.getByRole('heading', { level: 3, name: /senior frontend developer/i })).toBeVisible();
    await expect(journeySection.getByRole('heading', { level: 3, name: /earlier roles/i })).toBeVisible();

    await expect(journeySection.getByText(/apr 2023 - aug 2025/i)).toBeVisible();
    const cycloidHeading = journeySection.getByRole('heading', { level: 3, name: /senior software engineer.*cycloid/i });
    await expect(cycloidHeading).toBeVisible();

    const cycloidCard = cycloidHeading.locator('..');
    await expect(cycloidCard.getByRole('paragraph')).toHaveText([
      'Frontend & Product Engineering · AI-native development',
      'Jul 2026 - present',
      'I rejoined Cycloid to support its existing product and help build its next-generation platform. My role here involved product decisions, UI/UX, and full-stack feature delivery.',
      'I help define specs, engineer harness and context, and build reusable skills and guardrails. I coordinate parallel development, review implementations, test functionality and usability, and improve engineering processes and CI/CD performance.',
      'We work with Vue 3, Nuxt 4, TypeScript and Node.js in an AI-native environment, using Claude Code and Codex daily.',
    ]);
    await expect(journeySection.getByRole('heading', { level: 3, name: /dangz\.dev/i })).toBeVisible();

    await expect(journeySection.getByRole('heading', { level: 3 })).toHaveCount(7);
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
