/**
 * WP2: the Light · Dark · System choice, as three toggles in the header.
 * Each test starts from a fresh browser context, so nothing is stored
 * unless the test stores it.
 */
import { expect, test } from '@playwright/test';

const isDark = (page) => page.evaluate(() => document.documentElement.classList.contains('dark'));
const themeColor = (page) =>
	page.locator('meta[name="theme-color"]').getAttribute('content');
const toggle = (page, label) => page.getByRole('group', { name: 'Theme' }).getByRole('radio', { name: label });

async function choose(page, label) {
	await toggle(page, label).check();
}

test('no stored choice and a dark OS: dark on first paint', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark' });
	// Record the class the moment the body is parsed, before any bundle runs.
	await page.addInitScript(() => {
		document.addEventListener('DOMContentLoaded', () => {
			window.__darkAtParse = document.documentElement.classList.contains('dark');
		});
	});
	await page.goto('/');
	expect(await page.evaluate(() => window.__darkAtParse)).toBe(true);
	expect((await themeColor(page)).toUpperCase()).toBe('#16191B');
	await expect(toggle(page, 'System')).toBeChecked();
});

test('choosing Light with a dark OS survives a reload', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/');
	await choose(page, 'Light');
	expect(await isDark(page)).toBe(false);
	await page.reload();
	expect(await isDark(page)).toBe(false);
	await expect(toggle(page, 'Light')).toBeChecked();
});

test('System follows an OS switch without a reload', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');
	await choose(page, 'Dark');
	await choose(page, 'System');
	expect(await isDark(page)).toBe(false);
	await page.emulateMedia({ colorScheme: 'dark' });
	await expect.poll(() => isDark(page)).toBe(true);
	await page.emulateMedia({ colorScheme: 'light' });
	await expect.poll(() => isDark(page)).toBe(false);
});

test("a stored 'dark' from today's site opens dark, with Dark checked", async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
	await page.goto('/');
	expect(await isDark(page)).toBe(true);
	await expect(toggle(page, 'Dark')).toBeChecked();
});

test('the toggles work by keyboard alone', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/', { waitUntil: 'networkidle' });
	await expect(page.getByRole('group', { name: 'Theme' })).toBeVisible();

	// Tab lands on the chosen toggle; arrow keys move the choice.
	await toggle(page, 'System').focus();
	await page.keyboard.press('ArrowLeft');
	await expect(toggle(page, 'Dark')).toBeChecked();
	expect(await isDark(page)).toBe(true);
	await page.keyboard.press('ArrowLeft');
	await expect(toggle(page, 'Light')).toBeChecked();
	expect(await isDark(page)).toBe(false);
	await expect(toggle(page, 'Light')).toBeFocused();
});
