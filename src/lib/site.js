/**
 * Site-wide configuration — the ONE file to edit when personalising the blog.
 *
 * Posts are organised by free categories, written in each post's frontmatter
 * (`categories: [Project, Game, JavaScript]`): as many as fit, no list to
 * register them in. The Posts sidebar, /categories/ and the gallery are all
 * built from whatever the posts say.
 */
export const site = {
  // name: 'The Residual',
  name: "Rodrigo Vallejos",
  tagline: "what remains after the model fits",
  description:
    "Data science by a researcher: personal projects, data visualizations, re-analyses of public data and regular challenges like TidyTuesday, in R and Python.",

  // Your handle, used in the footer, about page and social links.
  author: "Rodrigo Vallejos",
  handle: "awakenedhaki",

  // Canonical production URL. The share buttons on every article bake this
  // into their links at build time (so they work even before JS loads), and
  // the sitemap uses it. Served by GitHub Pages; static/CNAME must match.
  url: "https://awakenedhaki.dev",

  // `menu: 'browse'` marks the item that opens the Topics dropdown. The href
  // is still a real page, so the item works as a plain link if the dropdown
  // is never opened (and for crawlers, which do not open disclosures).
  nav: [
    { href: "/blog/", label: "Posts" },
    { href: "/projects/", label: "Projects" },
    { href: "/visualizations/", label: "Visualizations" },
    { href: "/about/", label: "About" },
  ],

  // A post in any of these categories (matched without regard to case or
  // punctuation) is shown in the Visualizations gallery.
  gallery: ["Data visualization", "Visualization", "TidyTuesday"],

  // A post in this category, outside any series, is a one-part project on
  // the Projects page. Every series is a project already.
  projectCategory: "Project",
};

export const social = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/awakenedhaki",
  },
  {
    id: "bluesky",
    label: "Bluesky",
    href: "https://bsky.app/profile/awakenedhaki.bsky.social",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/rodrigovallejosch",
  },
  {
    id: "orcid",
    label: "ORCID",
    href: "https://orcid.org/0009-0004-9642-7830",
  },
  {
    id: "email",
    label: "Email",
    // mailto: rather than a contact form — no backend, no spam pipeline, and
    // it works from a phone's mail app in one tap.
    href: "mailto:rvallejos@awakenedhaki.dev",
  },
];

/**
 * The categories a post had before categories were free: a post that still
 * has `theme: <id>` and no `categories` is filed under the matching label.
 * Nothing needs to be added here; new posts use `categories` instead.
 */
export const legacyThemes = {
  opinion: "Opinion",
  review: "Article review",
  tutorial: "Tutorial",
  visualization: "Data visualization",
  analysis: "Public-data analysis",
  challenge: "Coding challenge",
};

/**
 * Projects — the Projects page. A post joins one with frontmatter
 * `series: <id>` and `part: <n>`; that is all a project needs. An entry here
 * is optional, for what the posts cannot say on their own: a better title
 * than the id, a blurb, and links to a playable demo or the code.
 *
 *   { id: "flappy-bird-evolved", title: "Flappy Bird, evolved",
 *     blurb: "…", demo: "https://…", code: "https://github.com/…" }
 *
 * Without an entry, the title comes from any part's `project:` frontmatter
 * (or the id, made readable), the blurb from the first part's description,
 * and the links from any part's `demo:` and `code:`.
 */
export const projects = [];

/** The registered record for a project id, or null. */
export function projectById(id) {
  return projects.find((p) => p.id === id) ?? null;
}
