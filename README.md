# Index

The personal site and notes of Lisa Swan, live at **[lisarae.ca](https://lisarae.ca)**.

Built with [Eleventy](https://www.11ty.dev/) and IndieWeb principles: publish here first, share elsewhere (POSSE). Every push to `main` is built and published by Vercel.

## Writing a post

1. Create a Markdown file in `content/posts/`. **The file name becomes the address**, so choose it as you'd want it to read in a link:
   `content/posts/on-flat-design.md` → `lisarae.ca/004/on-flat-design/`
2. Start the file with front matter:

   ```markdown
   ---
   number: 4
   title: On flat design
   description: One sentence for search results and link previews.
   date: 2026-12-20
   tags: design
   ---
   Your post starts here.
   ```

3. Commit and push (or open a pull request). Vercel publishes it within a minute or two.

### Rules worth remembering

- **`number`** is the catalogue number and is shown as **No. 004**. Use the next unused number. The build stops with a clear message if a post has no number or two posts share one, and the live site stays as it was until it's fixed.
- **Addresses are permanent.** Once a post is shared, don't rename its file or change its number. Editing the `title` is always safe, because the address comes from the file name.
- **Short links:** every post also gets `lisarae.ca/004/`, which redirects to the full address. Handy for sharing where space is tight.
- **Drafts:** add `draft: true` to the front matter. Drafts show while previewing on your own computer but are never published.
- **Images:** put the image next to the post's Markdown file and use `![Describe the image](./photo.jpg)`. Always write a real description: it's what screen readers announce. Images are resized and converted to modern formats automatically.
- **Tags** are optional and get their own pages at `/tags/…`.
- **Sharing elsewhere (POSSE):** after you post the link on Mastodon, Bluesky or anywhere else, add that post's address to the front matter and push again. It shows as "Also on Mastodon" and helps Bridgy match responses there back to your post:

  ```yaml
  syndication:
    - https://mastodon.social/@lisarae/113000000000000000
    - https://bsky.app/profile/lisarae.ca/post/3abc123
  ```

## Previewing on your computer

Requires [Node.js](https://nodejs.org/) 22 (see `.nvmrc`).

```sh
npm install      # once
npm start        # preview at http://localhost:8080, updates as you save
npm run build    # build the finished site into _site/
```

## Where things live

| Path | What it is |
| --- | --- |
| `_data/metadata.js` | Site title, description, canonical URL, your h-card details and profile links. One place to change who you are online. |
| `content/posts/` | Posts, one Markdown file each. |
| `content/about.md` | The About page. |
| `_includes/layouts/` | Page templates: `base.njk` (every page: header, footer h-card, dark mode) and `post.njk` (posts: h-entry). |
| `_data/webmentions.js`, `_config/webmentions.js`, `_includes/webmentions.njk` | Fetching responses from Webmention.io, sorting them onto posts, and showing them. |
| `_includes/postslist.njk` | The ruled post list used on the homepage and archive (h-feed). |
| `content/shortlinks.njk` | Generates the `/004/` short-link redirects. |
| `css/index.css` | All styles: colours, type, light and dark mode. |
| `public/` | Copied as-is to the site: fonts, favicon, your photo. |
| `eleventy.config.js` | Eleventy settings: feed, images, plugins. |

## IndieWeb features

- **h-card** in the footer of every page, with `rel="me"` links to profiles elsewhere.
- **h-entry** on every post and **h-feed** on post lists, so IndieWeb tools can read them.
- **Canonical** and **shortlink** tags on every post.
- **Atom feed** at `/feed/feed.xml`.
- **Webmentions:** replies, likes and reposts from other sites appear at the bottom of each post, under "Responses". Details below.

### How webmentions work here

1. Every page advertises [Webmention.io](https://webmention.io) as its webmention endpoint, so other IndieWeb sites can notify it when they link to a post.
2. [Bridgy](https://brid.gy) watches your Mastodon, Bluesky and GitHub accounts and turns replies, boosts and likes on posts that link here into webmentions too.
3. Every build fetches them from Webmention.io (`_data/webmentions.js`) and writes them into each post's HTML: like and repost counts, then replies in full. No JavaScript, and no one else's photo is shown. Responses from your own accounts are left out.
4. When a new webmention arrives, Webmention.io calls a Vercel deploy hook, so the site rebuilds and it appears within a few minutes.

**Settings it depends on:**

| Where | Setting |
| --- | --- |
| Vercel → Settings → Environment Variables | `WEBMENTION_IO_TOKEN`: the API key from webmention.io/settings |
| Vercel → Settings → Git → Deploy Hooks | A hook on `main`, whose URL is pasted into Webmention.io |
| webmention.io/settings/webhooks | The Vercel deploy hook URL |

To preview with real responses on your computer, run `WEBMENTION_IO_TOKEN=your-key npm start` (on your computer responses are saved for an hour; Vercel always fetches fresh). Without the key the site builds normally and shows no responses. To remove an unwanted response, delete it in the Webmention.io dashboard (or block the site there), then redeploy.

## Design

Design direction "D": a warm white field, Libre Bodoni for display type over Instrument Sans, and colour blocks inspired by Peter Saville's Factory Records sleeves. Light and dark modes follow the visitor's system setting, with a toggle in the header. Fonts are self-hosted under the SIL Open Font License (`public/fonts/`).

## Licence

The site's code started from [eleventy-base-blog](https://github.com/11ty/eleventy-base-blog) and is under the MIT licence (see `LICENSE`). The writing and photos are © Lisa Swan, all rights reserved.
