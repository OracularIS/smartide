# Smart IDE Docs

The user guide for Smart IDE and MOCA Client, published at
**https://oracularis.github.io/smartide/**. It is one of Oracular's product guides, all listed
at https://oracularis.github.io/.

The pages are plain GitHub Markdown in [`docs/`](docs). GitHub's own preview of a page shows
what readers will see, and every push to `main` publishes the site.

> [!IMPORTANT]
> This guide's pages are produced from the Smart IDE product source with each release, so a
> change made here directly is replaced by the next release. Send corrections to the Smart IDE
> team. Everything below describes how the site works, for anyone making a guide like it.

## What is where

| Path | What it is | Who changes it |
|------|------------|----------------|
| `docs/*/*.md` | The pages, one folder per sidebar section | Authors |
| `docs/index.md` | The home page | Authors |
| `docs/images/` | Screenshots and pictures | Authors |
| `docs/guide.yml` | The guide's name, colours, logo and sidebar sections | Authors, rarely |
| `docs/topics.json` | Stable links for the product's Help: `/go/<topic>/` | Authors, rarely |
| `src/` | The site: layout, theme, search and the build checks | Theme maintainers only |
| `next.config.mjs`, `source.config.ts`, `package.json` and the other files at the top | How the site is built | Theme maintainers only |
| `.github/workflows/nextjs.yml` | GitHub's own Next.js Pages workflow, with Node 22 | Nobody |

Authors only ever touch `docs/`.

## Edit a page

1. Open the page in `docs/` on GitHub and choose the pencil (**Edit this file**).
2. Make the change. **Preview** shows it as readers will see it: callouts, numbered steps,
   images and links.
3. Choose **Commit changes**. The site is updated about two minutes later.

If something on the page is broken - a link to a page or heading that does not exist, a missing
image - the build stops, the live site stays as it was, and GitHub e-mails you the reason with the
file and line. Fix it and commit again.

## Write a page

Each page starts with front matter:

```markdown
---
title: Run a query
summary: Run everything in the editor or just a selection.
section: how-to
order: 50
keywords: run, execute, query, selection
---
```

- `title`: the page's name, up to 60 characters. It is the page heading, so do not repeat it as
  a `#` heading.
- `summary`: one sentence, up to 160 characters, shown under the title, in search results and
  on the home page.
- `section`: which sidebar section the page is in, one of the `id`s in `guide.yml`.
- `order`: its place in that section, smallest first. Leave gaps (10, 20, 30) so pages can be
  added between.
- `keywords` (optional): more words search should find the page by.

Then write the page with `##` and `###` headings. The parts below are all ordinary GitHub
Markdown, so GitHub previews them too.

### Callouts

```markdown
> [!NOTE]
> Smart IDE starts in **Local Agent** mode, so there is nothing to set up.
```

`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` and `[!CAUTION]` each get their own colour and
icon. Use them sparingly: one or two a page.

### Steps

A numbered list on a page in a folder listed under `stepsIn` in `guide.yml` is shown as steps:

```markdown
1. Open **Settings**.
2. Choose **Connection Mode**, then **Local Agent**.
```

### Images

```markdown
![The Settings window](../images/settings.png)
```

- Every image needs alt text: what it shows, for people who cannot see it.
- Put a dark-theme version beside it as `settings.dark.png`; readers in dark mode see that one.
- Readers can click an image to see it larger.

### Tabs

For the same task done differently, for example on Windows and macOS: a `<!-- tabs -->` line,
then one `###` heading per tab. The tabs end at the next `##` heading.

```markdown
<!-- tabs -->

### Windows

Open **Command Prompt**...

### macOS

Open **Terminal**...
```

GitHub's preview shows each tab as its own `###` section.

### Accordions

For questions and problems a reader looks up, so the page stays short:

```markdown
<details>
<summary>The agent does not start</summary>

What to do...

</details>
```

Leave a blank line after `<summary>` and before `</details>`. These two are the only HTML a page
may use.

### Cards

The home page shows a card for each sidebar section, linking to its first page. Nothing to write.

### Links

Link to another page by its file, relative to the page you are on, optionally to a heading:

```markdown
See [Install the agent](../how-to/install-the-agent.md#get-the-agent).
```

A heading's anchor is its text in lower case, with spaces as `-` and punctuation removed, as
GitHub makes it. Links to websites (`https://...`) are allowed; links into `src/` or to absolute
paths are not.

## Preview on your computer

You need Node.js 22 or newer.

```bash
npm ci
npm run dev
```

Then open http://localhost:3000/. Pages reload as you save. `npm run build` runs every check the
publish runs.

## Publish

Push to `main`, or commit on GitHub. The **Deploy Next.js site to Pages** workflow under
**Actions** builds the site and publishes it. A failed build changes nothing on the live site.

## Help links: `topics.json`

A product's **Help** and **?** buttons link to `https://oracularis.github.io/<guide>/go/<topic>/`,
never to a page directly, so pages can be renamed without breaking older versions of the product.
`docs/topics.json` says where each topic goes:

```json
{
  "connection-server-url": "how-to/add-and-edit-connections#add-a-connection"
}
```

A target is a page's path in `docs/` without `.md`, optionally with `#heading`, in lower case.
The build fails on any other form, and if a topic points to a page or heading that does not exist. Never remove a
topic a released product uses; point it somewhere else instead.

## `guide.yml`

| Key | What it does |
|-----|--------------|
| `name` | The product name in the header and browser tab |
| `description` | What the guide covers, for search engines and link previews |
| `colors.light`, `colors.dark` | The accent colour (links, current page, buttons) in each theme, as `#rrggbb`. The build refuses a colour with less than 4.5:1 contrast (WCAG AA) |
| `logo` | Optional: an SVG file in `docs/` shown in the header instead of the Oracular mark. It must be a plain drawing - shapes, paths, gradients - and the build refuses anything else, such as scripts, animation, links or embedded content |
| `sections` | The sidebar's sections, in order: an `id` (a page's `section`) and a `label` |
| `stepsIn` | Folders whose numbered lists are shown as steps |
| `extraKeys` | Front matter keys allowed beyond the standard ones |
| `bannedTerms` | Optional: words that must never appear on a page; the build fails on one |

## What the build checks

The build fails, and the live site stays as it was, when:

- a link points to a page, heading, tab or accordion that does not exist;
- an image is missing or has no alt text;
- a page has HTML other than `<details>`/`<summary>`, or a word from `bannedTerms`;
- front matter is missing a field, has an unknown one, is too long, or names a section that is not in `guide.yml`;
- a `topics.json` entry is not a plain page path, or points to a page or heading that does not exist;
- an accent colour fails WCAG AA contrast;
- the logo is not a plain SVG drawing in `docs/`.

## A new guide in 15 minutes

1. Create a **public** repository in the OracularIS organisation, named as the guide's address
   should be: `oracularis.github.io/<repository>/`.
2. Copy every file of this repository into it except the contents of `docs/`.
3. In `docs/`, write `guide.yml` (name, description, colours, sections), `index.md` and a first
   page in each section's folder. `topics.json` is optional.
4. In the repository's **Settings > Pages**, set **Source** to **GitHub Actions**.
5. Push to `main`. When the workflow is green, the guide is live.
6. Add a card for it to the home page, in the `OracularIS/oracularis.github.io` repository.

## For theme maintainers

- `next.config.mjs` must keep the form `const config = { ... }; export default config;` with the
  MDX plugin applied after it. GitHub's **Setup Pages** step edits that object to add the
  guide's address; it cannot find it inside `export default withMDX(config)`, and every publish
  would fail.
- `.github/workflows/nextjs.yml` is GitHub's Next.js starter workflow unchanged, except
  `node-version: "22"` and `NEXT_TELEMETRY_DISABLED` on the build step.
- Everything is free: public repository, GitHub Pages and Actions. Fonts are part of the site,
  and search runs in the reader's browser, with no outside service.
- Built with [Fumadocs](https://fumadocs.dev) on Next.js. The guide's Markdown is turned into its
  components by `src/lib/remark-guide.ts`, which also holds the link and image checks.
