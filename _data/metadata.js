// Site-wide data. Every template can read these values as `metadata.*`.
// This is the single source of truth for your identity and canonical URL:
// the feed, the h-card and (later) the rel="me" links all pull from here.
export default {
	// The site
	title: "Index",
	description: "Notes from Lisa Swan, a marketing & digital strategist in Winnipeg.",
	// Canonical root: https, no www, trailing slash. Never change once published.
	url: "https://lisarae.ca/",
	language: "en-CA",

	// You: this becomes your h-card
	author: {
		name: "Lisa Swan",
		url: "https://lisarae.ca/",
		photo: "/img/avatar.jpg",
		note: "Marketing & digital strategist living in Winnipeg.",
	},

	// Profiles elsewhere: these become rel="me" links
	profiles: [
		{ name: "GitHub", url: "https://github.com/lisarae" },
		{ name: "LinkedIn", url: "https://www.linkedin.com/in/lisaraeswan/" },
		// TODO: add once Mastodon two-factor sign-in is sorted out:
		// { name: "Mastodon", url: "https://mastodon.social/@lisarae" },
	],

	// Feeds you publish
	feeds: {
		atom: "/feed/feed.xml",
	},
};
