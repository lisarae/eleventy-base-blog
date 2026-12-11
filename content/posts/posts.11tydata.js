// Settings for every post in this folder.
export default {
	tags: [
		"posts"
	],
	layout: "layouts/post.njk",
	eleventyComputed: {
		// Canonical address: /001/hello-world/
		// The number comes from `number:` in the post's front matter and the
		// name comes from the file name (hello-world.md), so editing a post's
		// title never changes its address.
		permalink: (data) => {
			if (data.permalink === false) {
				return false;
			}
			if (typeof data.number !== "number") {
				throw new Error(`Post ${data.page.inputPath} needs a catalogue number, e.g. "number: 2" in its front matter.`);
			}
			const id = String(data.number).padStart(3, "0");
			return `/${id}/${data.page.fileSlug}/`;
		},
	},
};
