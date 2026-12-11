// Filters for sorting webmentions onto the right post and into
// counts (likes, reposts) and replies.
import metadata from "../_data/metadata.js";

// Compare addresses loosely: ignore http/https, www, ?query, #hash and the
// trailing slash, so https://lisarae.ca/001 and http://www.lisarae.ca/001/
// count as the same page.
function normalize(url) {
	try {
		const u = new URL(url, metadata.url);
		return (u.hostname.replace(/^www\./, "") + u.pathname.replace(/\/+$/, "")).toLowerCase();
	} catch {
		return "";
	}
}

// Only ever link to ordinary web addresses.
function safeUrl(url) {
	try {
		const u = new URL(url);
		return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
	} catch {
		return null;
	}
}

// Your own accounts. Bridgy sends a "mention" when your own Mastodon or
// Bluesky copy links back to the post; those aren't responses, so skip them.
const ownUrls = new Set(
	[metadata.url, metadata.author.url, ...metadata.profiles.map((p) => p.url)].map(normalize)
);

const MAX_REPLY_LENGTH = 1000;

export default function (eleventyConfig) {
	// Every mention for one post, matched by its full address or its short link.
	// Usage: {% set mentions = webmentions | webmentionsForPage(page.url, number) %}
	eleventyConfig.addFilter("webmentionsForPage", (mentions, pageUrl, number) => {
		if (!Array.isArray(mentions) || !pageUrl) return { likes: 0, reposts: 0, replies: [] };

		const targets = new Set([normalize(pageUrl)]);
		if (typeof number === "number") {
			targets.add(normalize(`/${String(number).padStart(3, "0")}/`));
		}

		const seen = new Set();
		const forPage = mentions.filter((m) => {
			if (!m || m["wm-private"]) return false;
			if (!targets.has(normalize(m["wm-target"]))) return false;
			if (ownUrls.has(normalize(m.author?.url || ""))) return false;
			// The same response can arrive twice (full address and short link)
			const key = `${m["wm-property"]}|${m.url || m["wm-source"]}`;
			if (seen.has(key)) return false;
			seen.add(key);
			return true;
		});

		const replies = forPage
			.filter((m) => m["wm-property"] === "in-reply-to" || m["wm-property"] === "mention-of")
			.map((m) => {
				let text = (m.content?.text || "").trim();
				if (text.length > MAX_REPLY_LENGTH) text = text.slice(0, MAX_REPLY_LENGTH).trimEnd() + "…";
				return {
					kind: m["wm-property"] === "in-reply-to" ? "reply" : "mention",
					authorName: m.author?.name || (safeUrl(m.author?.url) ? new URL(m.author.url).hostname : "Someone"),
					authorUrl: safeUrl(m.author?.url),
					url: safeUrl(m.url) || safeUrl(m["wm-source"]),
					date: new Date(m.published || m["wm-received"]),
					text,
				};
			})
			.sort((a, b) => a.date - b.date);

		return {
			likes: forPage.filter((m) => m["wm-property"] === "like-of").length,
			reposts: forPage.filter((m) => m["wm-property"] === "repost-of").length,
			replies,
		};
	});

	// "1 like", "3 likes"
	eleventyConfig.addFilter("pluralize", (count, singular, plural) => {
		return `${count} ${count === 1 ? singular : plural || singular + "s"}`;
	});

	// A friendly name for a syndicated copy: https://mastodon.social/... -> "Mastodon"
	eleventyConfig.addFilter("syndicationName", (url) => {
		const names = {
			"mastodon.social": "Mastodon",
			"bsky.app": "Bluesky",
			"github.com": "GitHub",
			"linkedin.com": "LinkedIn",
		};
		try {
			const host = new URL(url).hostname.replace(/^www\./, "");
			return names[host] || host;
		} catch {
			return url;
		}
	});
}
