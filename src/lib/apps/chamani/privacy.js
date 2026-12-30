/**
 * Chamani's privacy policy: what its pages share.
 *
 * Google Play and the app both point to /apps/chamani/privacy/. The source of
 * the text is docs/privacy-policy.md (and .de.md, .es.md, .fr.md, .it.md) in
 * the app's repository. Each file in ./privacy is a copy without the title,
 * the date line and the note on translations, which are below. Keep the text
 * and the date the same here, in the app and in the Data safety form.
 *
 * To add a language: copy its text to ./privacy/<lang>.md, add it to
 * `versions`, add src/routes/apps/chamani/privacy/<lang>/+page.svelte, and add
 * its address to prerender.entries in svelte.config.js. The language links
 * then appear on every version by themselves.
 */

/** Date of the policy, as YYYY-MM-DD. scripts/check-policies.mjs stops the
 *  build while this, or anything in the text, is still a [PLACEHOLDER]. */
export const updated = '2026-12-30';

const base = '/apps/chamani/privacy/';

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
		title: 'Chamani privacy policy',
		updatedLabel: 'Last updated:',
		languagesLabel: 'Languages',
		description:
			'What Chamani, a gym log for Android, stores on your phone, when data leaves the app, and how to delete it.'
	},
	{
		lang: 'de',
		name: 'Deutsch',
		href: `${base}de/`,
		title: 'Datenschutzerklärung für Chamani',
		updatedLabel: 'Zuletzt aktualisiert:',
		languagesLabel: 'Sprachen',
		note: 'Diese Datenschutzerklärung wurde von einer KI übersetzt und nicht von Menschen geprüft, die Deutsch fließend sprechen. Die englische Fassung ist das Original.',
		original: 'Englische Fassung lesen',
		description: 'Was Chamani, ein Trainingslog für Android, auf deinem Handy speichert, wann Daten die App verlassen und wie du sie löschst.'
	},
	{
		lang: 'es',
		name: 'Español',
		href: `${base}es/`,
		title: 'Política de privacidad de Chamani',
		updatedLabel: 'Última actualización:',
		languagesLabel: 'Idiomas',
		note: 'Esta política la ha traducido una IA y no la ha revisado ninguna persona que hable español con fluidez. La versión en inglés es la original.',
		original: 'Leer la versión en inglés',
		description: 'Qué guarda en tu teléfono Chamani, un registro de gimnasio para Android, cuándo salen datos de la app y cómo borrarlos.'
	},
	{
		lang: 'fr',
		name: 'Français',
		href: `${base}fr/`,
		title: 'Politique de confidentialité de Chamani',
		updatedLabel: 'Dernière mise à jour :',
		languagesLabel: 'Langues',
		note: 'Cette politique a été traduite par une IA et n’a pas été relue par des personnes qui parlent couramment français. La version anglaise est l’original.',
		original: 'Lire la version anglaise',
		description: 'Ce que Chamani, un carnet de musculation pour Android, enregistre sur votre téléphone, quand des données quittent l’app et comment les supprimer.'
	},
	{
		lang: 'it',
		name: 'Italiano',
		href: `${base}it/`,
		title: 'Informativa sulla privacy di Chamani',
		updatedLabel: 'Ultimo aggiornamento:',
		languagesLabel: 'Lingue',
		note: 'Questa informativa è stata tradotta da un’IA e non è stata controllata da persone che parlano correntemente italiano. La versione inglese è l’originale.',
		original: 'Leggi la versione inglese',
		description: 'Che cosa salva sul tuo telefono Chamani, un diario di palestra per Android, quando i dati escono dall’app e come eliminarli.'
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
