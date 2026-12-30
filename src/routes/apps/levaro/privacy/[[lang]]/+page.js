import { redirect } from '@sveltejs/kit';

/*
 * Chamani was called Levaro when its privacy policy was first published. The
 * five old addresses lead to the new ones. The host is static, so the build
 * writes each one as a small page that sends the browser on, with or without
 * JavaScript. They are listed in prerender.entries in svelte.config.js.
 */
export function load({ params }) {
	redirect(308, `/apps/chamani/privacy/${params.lang ? `${params.lang}/` : ''}`);
}
