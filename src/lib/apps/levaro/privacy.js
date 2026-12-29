/**
 * Levaro's privacy policy: what its pages share.
 *
 * Google Play and the app both point to /apps/levaro/privacy/. The source of
 * the text is docs/privacy-policy.md (and .de.md, .es.md, .fr.md, .it.md) in
 * the app's repository. Each file in ./privacy is a copy without the title,
 * the date line and the note on translations, which are below. Keep the text
 * and the date the same here, in the app and in the Data safety form.
 *
 * To add a language: copy its text to ./privacy/<lang>.md, add it to
 * `versions`, add src/routes/apps/levaro/privacy/<lang>/+page.svelte, and add
 * its address to prerender.entries in svelte.config.js. The language links
 * then appear on every version by themselves.
 */

/** Date of the policy, as YYYY-MM-DD. scripts/check-policies.mjs stops the
 *  build while this, or anything in the text, is still a [PLACEHOLDER]. */
export const updated = '[DATE]';

const base = '/apps/levaro/privacy/';

/**
 * The versions that have a page. English is the original and comes first.
 * A translation also needs `note` (shown at the top) and `original` (the
 * link to the English version).
 */
export const versions = [
	{
		lang: 'en',
		name: 'English',
		href: base,
		title: 'Privacy policy for Levaro',
		updatedLabel: 'Last updated:',
		languagesLabel: 'Languages',
		description:
			'What Levaro, a gym log for Android, stores on your phone, when data leaves the app, and how to delete it.'
	}
];

/** The date written out in the page's language; a placeholder stays as it is. */
export function formatUpdated(lang) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(updated)) return updated;
	const locale = lang === 'en' ? 'en-GB' : lang;
	return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
		new Date(`${updated}T00:00:00Z`)
	);
}
