# Smart IDE Docs

The user guide for Smart IDE and MOCA Client, published at
**https://oracularis.github.io/smartide/**. It is one of the Smart IS product guides, all listed
at https://oracularis.github.io/.

This repository is where the guide is written: edit a page here and it is published. The pages are
plain GitHub Markdown in [`docs/`](docs). GitHub's own preview of a page shows what readers will
see, and every push to `main` publishes the site. The site itself comes from the Smart IS guide
template, `OracularIS/docstemplate`.

## What is where

| Path | What it is | Who changes it |
|------|------------|----------------|
| `docs/*/*.md` | The pages, one folder per sidebar section | Authors |
| `docs/index.md` | The home page | Authors |
| `docs/images/` | Screenshots and pictures | Authors |
| `docs/release-notes/` | One page per release of MOCA Client, Smart IDE and the agent | Authors, after each release |
| `docs/guide.yml` | The guide's name, colours, logo and sidebar sections | Authors, rarely |
| `docs/topics.json`, `src/app/go/` | The old `/go/<topic>/` addresses, for app versions up to 2.5 ([below](#the-old-go-addresses)) | Nobody: removed later |
| `src/` | The site: layout, theme, search and the build checks | Theme maintainers only |
| `next.config.mjs`, `source.config.ts`, `package.json` and the other files at the top | How the site is built | Theme maintainers only |
| `.github/workflows/nextjs.yml` | GitHub's own Next.js Pages workflow, with Node 22 | Nobody |

Authors only ever touch `docs/`.

## Edit a page

1. Open the page in `docs/` on GitHub and choose the pencil (**Edit this file**).
2. Make the change. **Preview** shows it as readers will see it: callouts, numbered steps,
   images and links.
3. Choose **Commit changes**. The site is updated about two minutes later.

If something on the page is broken, such as a link to a page or heading that does not exist or a
missing image, the build stops, the live site stays as it was, and GitHub e-mails you the reason with the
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
- `group`: in a section that has groups in `guide.yml`, which one the page is under (its `id`).
  Every page of such a section names one; a page of any other section has none.
- `keywords` (optional): more words search should find the page by.
- `since` (optional): the product version the page's feature first came in, in quotes, such as
  `since: "2.5"`. It is shown as a **Since 2.5** badge under the summary.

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

### Since badges

To mark a part of a page that came in a later version, write `*Since 2.5*`: an emphasis whose
whole text is "Since" and a version number. It is shown as a small badge, in a paragraph or at the
end of a heading. GitHub's preview shows it in italics.

```markdown
## Remove a user *Since 2.5*
```

A heading keeps the anchor GitHub gives it, badge included: link to the one above as
`#remove-a-user-since-25`. Other emphasis is left as it is.

### The home page

The home page is built from `guide.yml` and `docs/index.md`:

- a hero: the guide's name, its `description`, a **Get started** button and, when `hero` names a
  picture, that picture (with its `.dark.png` in dark mode);
- the text of `docs/index.md`, a short introduction;
- **Start here**: the pages listed in `start`, numbered, each with its summary;
- **Browse the guide**: a card for each group and section, with its icon and its first pages.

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

## Links from Smart IDE

**Help**, the **?** buttons and **What to try** in MOCA Client and Smart IDE open a page and heading
here directly: `https://oracularis.github.io/smartide/<section>/<page>/#<heading>`. The list of
those links, and the check that they still work, belong to the product, not to this repository.

So a page or heading that a released version links to keeps its file name and its heading text.
Change the words around it freely. To move or rename one, add the new page first, ask the Smart IDE
team to link to it, and remove the old one only once no version in use links to it. When in doubt,
ask them before renaming a page or a heading.

### The old /go/ addresses

> [!IMPORTANT]
> MOCA Client and Smart IDE up to version 2.5 open `/go/<topic>/` addresses instead, made by
> `src/app/go/` from `docs/topics.json`. They are temporary: **remove both once the app version
> that links to pages directly is in production**. The Smart IDE team says when. Until then keep
> them as they are and add nothing to `topics.json`; the build checks that each topic still points
> to a page and heading that exist.

## Release notes

`docs/release-notes/` has one page per production release of MOCA Client, Smart IDE and the agent,
newest first, and the home page shows the newest release's notes as **What's new**. After each
release:

1. Add `docs/release-notes/<version with - for .>.md`, for example `2-5-46623.md`, with
   `section: release-notes` and `order:` minus the last part of the version (`-46623`), so the newest
   comes first.
2. Replace the **What's new** part of `docs/index.md` with the new release's notes and a link to
   its page.
3. Name the agent version on the release's page: "Released <date>. Agent version <version>." An
   agent or desktop version published after the web release, with changes that belong to it, is
   named on that release's page, and its changes go there too.
4. Keep to the guide's writing rules: plain words, what changed and why it matters to the reader,
   nothing internal.

## `guide.yml`

| Key | What it does |
|-----|--------------|
| `name` | The product name in the header and browser tab |
| `description` | What the guide covers, for search engines and link previews |
| `colors.light`, `colors.dark` | The accent colour (links, current page, buttons) in each theme, as `#rrggbb`. The build refuses a colour with less than 4.5:1 contrast (WCAG AA) |
| `logo` | Optional: the product's own logo, an SVG file in `docs/` shown in its own colours in the header, after "Smart IS /", instead of the default mark in the accent colour. It must be a plain drawing (shapes, paths, gradients), and the build refuses anything else, such as scripts, animation, links or embedded content |
| `sections` | The sidebar's sections, in order: an `id` (a page's `section`), a `label`, an optional `icon` and optional `groups`. Each group has an `id` (a page's `group`), a `label` and an optional `icon`, and opens in the sidebar to its pages |
| `hero` | Optional: a PNG in `docs/`, the picture on the home page; a `.dark.png` beside it is shown in dark mode |
| `start` | Optional: up to four pages for the home page's **Start here**, by their path in `docs/` without `.md` |
| `stepsIn` | Folders whose numbered lists are shown as steps |
| `extraKeys` | Front matter keys allowed beyond the standard ones |
| `bannedTerms` | Optional: words that must never appear on a page; the build fails on one |
| `versions` | Optional: the guide's major versions, newest first, each an `id` (`"2"`) and a `label` (`"2.x"`). The first is at the guide's address; the others under `v/<id>/`. The version selector shows only when there are two or more |
| `languages` | Optional: the guide's languages, each an `id` (`fr`) and a `label` (`Français`). The first is at the guide's address; the others under `<id>/`. The language selector shows only when there are two or more |

## What the build checks

The build fails, and the live site stays as it was, when:

- a link points to a page, heading, tab or accordion that does not exist;
- an image or a linked file is missing, is a symbolic link or lies outside `docs/`, or an image has no alt text;
- a page has HTML other than `<details>` and `<summary>Title</summary>`, uses MDX (JSX, `import`/`export` or `{...}` expressions), or a word from `bannedTerms`;
- `docs/` holds an `.mdx` file: pages are `.md`;
- front matter is missing a field, has an unknown one, is too long, or names a section that is not in `guide.yml`;
- a page of a section with groups names no group, or one the section does not have;
- a `topics.json` entry is not a plain page path, or points to a page or heading that does not exist;
- `hero` is not a PNG in `docs/`, or `start` names a page that does not exist;
- an accent colour fails WCAG AA contrast;
- the logo is not a plain SVG drawing in `docs/`;
- `since` is not a version number in quotes;
- `versions` or `languages` lists an id twice, or a language id is one the site already uses
  (`v`, `api`, `go`, `images` or a section's id);
- `GUIDE_VERSION` or `GUIDE_LANGUAGE` is not in `guide.yml`, or is the first of its list.

## Versions and languages

A guide starts with one version in one language. When a product has a new major version and
readers still use the old one, or the guide is translated, each is its own build of the site,
served under the guide's address. Nothing is copied in the repository.

### Addresses

| Build | Address |
|-------|---------|
| The current version, first language | `oracularis.github.io/<guide>/<section>/<page>/`, as today |
| An older version | `oracularis.github.io/<guide>/v/<id>/<section>/<page>/` |
| Another language | `oracularis.github.io/<guide>/<id>/<section>/<page>/` |
| An older version in another language | `oracularis.github.io/<guide>/<language>/v/<version>/<section>/<page>/` |

The current version never moves, so links from the product keep working.

### Which build this is

Two settings, read when the site is built, say which version and language a build is. Unset, it is
the first of each in `guide.yml`, at the guide's address.

| Setting | Example | Builds |
|---------|---------|--------|
| `GUIDE_VERSION` | `GUIDE_VERSION=1` | Version `1` of `versions`, under `v/1/` |
| `GUIDE_LANGUAGE` | `GUIDE_LANGUAGE=fr` | Language `fr` of `languages`, under `fr/` |

Each must be an id from `guide.yml` other than the first. The version and language selectors, at
the top of the sidebar, open the same page in the other build; a page that does not exist there
opens the not-found page, which offers search.

### Keep an older major version

Do this when version 3 is released and the guide for 2.x should stay online.

1. Tag the last commit of the 2.x guide, for example `guide-2.x`, and push the tag. The tag must
   include this versions support.
2. On `main`, add the new version first in `guide.yml`:

   ```yaml
   versions:
     - id: "3"
       label: "3.x"
     - id: "2"
       label: "2.x"
   ```

3. In `.github/workflows/nextjs.yml`, after **Build with Next.js** and before **Upload artifact**,
   build the tag a second time and put it in `out/v/2/`:

   ```yaml
         - name: Checkout version 2
           uses: actions/checkout@v4
           with: { ref: guide-2.x, path: versions/2 }
         - name: Setup Pages for version 2
           uses: actions/configure-pages@v5
           with: { static_site_generator: next, generator_config_file: versions/2/next.config.mjs }
         - name: Build version 2
           working-directory: versions/2
           env: { NEXT_TELEMETRY_DISABLED: "1", GUIDE_VERSION: "2" }
           run: |
             yq -i '.versions = load("../../docs/guide.yml").versions' docs/guide.yml
             npm ci
             npx --no-install next build
             mkdir -p ../../out/v
             mv out ../../out/v/2
   ```

   The second **Setup Pages** gives the tag's build the guide's address, and `GUIDE_VERSION` puts
   it under `v/2/`. The `yq` line gives it `main`'s list of versions, so its selector also offers
   the newer ones.
4. Push. The upload holds both builds: 3.x at the guide's address, 2.x under `v/2/`.

If 2.x pages will still change, use a branch, such as `guide-2.x`, instead of a tag: `ref:` takes
either, and each publish builds the branch as it is then.

### Add a language

Not built yet: the site reads its pages from `docs/` only. When a guide is translated:

1. Add the language to `languages` in `guide.yml`, after the first.
2. Its pages go in their own folder beside `docs/`, named for the language, such as `docs-fr/`,
   with the same folders and file names as `docs/` and its own `guide.yml` for the translated
   name and labels. Front matter and the build checks are the same.
3. A third build in the workflow, like the version build above with `GUIDE_LANGUAGE: fr` and the
   site reading `docs-fr/`, puts it in `out/fr/`.

## A new guide

New guides start from the template repository, `OracularIS/docstemplate`, which explains how.

## For theme maintainers

- `next.config.mjs` must keep the form `const config = { ... }; export default config;` with the
  MDX plugin applied after it. GitHub's **Setup Pages** step edits that object to add the
  guide's address; it cannot find it inside `export default withMDX(config)`, and every publish
  would fail.
- `GUIDE_VERSION` and `GUIDE_LANGUAGE` are applied in `next.config.mjs` after that object, by
  adding `/<language>/v/<version>` to the base path GitHub set, as the MDX plugin is.
- `.github/workflows/nextjs.yml` is GitHub's Next.js starter workflow unchanged, except
  `node-version: "22"` and `NEXT_TELEMETRY_DISABLED` on the build step.
- Everything is free: public repository, GitHub Pages and Actions. Fonts are part of the site,
  and search runs in the reader's browser, with no outside service.
- Built with [Fumadocs](https://fumadocs.dev) on Next.js. The guide's Markdown is turned into its
  components by `src/lib/remark-guide.ts`, which also holds the link and image checks.
