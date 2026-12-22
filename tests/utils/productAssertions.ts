import { expect, Locator } from '@playwright/test';

export async function expectProductCategory(category: Locator, expectedCategory: string): Promise<void> {
  await expect(category).toBeVisible();
  await expect.poll(async () => category.evaluate(element => {
    const content = element.cloneNode(true) as Element;
    // Google adds promotional annotations inside otherwise correct category text.
    content.querySelectorAll('.google-anno-skip').forEach(annotation => annotation.remove());
    return (content.textContent ?? '').replace(/\s+/g, ' ').trim();
  })).toBe(expectedCategory.replace('Category:', '').replace(/\s+/g, ' ').trim());
}
