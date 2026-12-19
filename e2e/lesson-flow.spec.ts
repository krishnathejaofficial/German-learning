import { expect, test } from '@playwright/test';

test('pick A1, open Lesson 1, go through every slide, complete it, see Next lesson', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Choose your level' })).toBeVisible();
  await page
    .getByRole('link', { name: /A1\s*Beginner/ })
    .last()
    .click();
  await expect(page).toHaveURL(/\/level\/a1$/);

  // The 12 lessons live in the drawer opened by the three-line menu button.
  await page.getByRole('button', { name: 'Open the lessons menu' }).click();
  const list = page.getByRole('list', { name: 'A1 lessons' }).last();
  await expect(list.getByTestId('lesson-row')).toHaveCount(12);
  await expect(list.getByTestId('lesson-row').nth(1)).toHaveAttribute('data-state', 'coming-soon');
  await list.getByRole('link', { name: /Guten Tag!/ }).click();

  await expect(page).toHaveURL(/\/level\/a1\/lesson\/a1-l01$/);
  await expect(page.getByRole('heading', { name: 'Guten Tag!', level: 1 })).toBeVisible();

  const counter = page.getByTestId('slide-counter');
  const total = Number((await counter.textContent())!.split(' of ')[1]);
  expect(total).toBeGreaterThan(5);
  for (let i = 1; i < total; i++) {
    await expect(counter).toHaveText(`${i} of ${total}`);
    await page.getByTestId('next-slide').click();
  }
  await expect(counter).toHaveText(`${total} of ${total}`);

  await page.getByTestId('mark-complete').click();
  await expect(page).toHaveURL(/\/complete$/);
  await expect(page.getByRole('heading', { name: 'Lektion 1 abgeschlossen' })).toBeVisible();
  const next = page.getByTestId('next-lesson');
  await expect(next).toHaveText(/Next lesson \(coming soon\)/);
  await next.click();
  await expect(page.getByRole('heading', { name: 'This lesson is being prepared' })).toBeVisible();
});

test('keyboard navigation and resume', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard test runs on desktop only');
  await page.goto('/level/a1/lesson/a1-l01');
  const counter = page.getByTestId('slide-counter');
  await expect(counter).toHaveText(/^1 of /);
  await page.locator('body').click({ position: { x: 5, y: 300 } });
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(counter).toHaveText(/^3 of /);
  await page.keyboard.press('ArrowLeft');
  await expect(counter).toHaveText(/^2 of /);
  await page.reload();
  await expect(counter).toHaveText(/^2 of /);
});

test('unknown routes show not found; coming-soon lessons show placeholder', async ({ page }) => {
  await page.goto('/level/b2/lesson/b2-l05');
  await expect(page.getByRole('heading', { name: 'This lesson is being prepared' })).toBeVisible();
  await page.goto('/nowhere');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
