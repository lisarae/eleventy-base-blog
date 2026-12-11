// Webmentions: replies, likes and reposts from other sites, collected for
// you by Webmention.io (and by Bridgy, from Mastodon, Bluesky and GitHub).
//
// They are fetched once per build and written into each post's HTML, so they
// work without JavaScript. Webmention.io triggers a Vercel rebuild whenever a
// new one arrives (see README), so new mentions appear within a few minutes.
//
// Needs the WEBMENTION_IO_TOKEN environment variable (Vercel → Settings →
// Environment Variables, or a local .env). Without it the build still works;
// posts just show no responses.
import Fetch from "@11ty/eleventy-fetch";
import metadata from "./metadata.js";

const API = "https://webmention.io/api/mentions.jf2";

export default async function () {
	const token = process.env.WEBMENTION_IO_TOKEN;
	if (!token) {
		console.warn("[webmentions] WEBMENTION_IO_TOKEN is not set, so no responses will be shown.");
		return [];
	}

	const domain = new URL(metadata.url).hostname;
	const url = `${API}?domain=${encodeURIComponent(domain)}&token=${encodeURIComponent(token)}&per-page=1000`;

	try {
		const feed = await Fetch(url, {
			// Cached on disk for an hour, so `npm start` doesn't call the API on
			// every save. Vercel starts every build fresh, so it always gets the latest.
			duration: "1h",
			type: "json",
		});
		const children = Array.isArray(feed?.children) ? feed.children : [];
		console.log(`[webmentions] ${children.length} fetched from Webmention.io.`);
		return children;
	} catch (e) {
		// Never fail the build over responses: publish the post without them.
		console.warn(`[webmentions] Couldn't fetch from Webmention.io (${e.message}). Building without them.`);
		return [];
	}
}
