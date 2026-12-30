# Jeanie’s Life & Travel Adventures

Collect moments, not souvenirs

[Read the blog](https://jeaniefun.github.io/jeanies-travel-blog/) · [South Korea in pictures](https://jeaniefun.github.io/jeanies-travel-blog/posts/south-korea-in-pictures/)

This Astro project contains the South Korea post and its four photographs. It uses Markdown for articles and has no visitor analytics.

## Preview on your computer

With Node.js 24 LTS installed, open a terminal in this folder and run the following commands.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro. Press Ctrl+C to stop the preview.

## Write a post

Run `npm run new -- "My next trip"` and follow [the writing guide](WRITING.md). Each article lives in its own folder under `src/content/posts/`.

**Keep private drafts outside a public repository.** The draft setting hides an article from the built website. Anyone with access to the repository can still read committed files and their history.

## Build

Run `npm run build` to generate the website in `dist/`. Run `npm run preview` to inspect the result. The original website address is in `src/site.ts`. A future-dated article appears after the first build on or after that date in Singapore.

## GitHub Pages

The editable Astro project is on `main`. GitHub Pages publishes the files at the root of the `gh-pages` branch.

To prepare an update, run `npm run build:pages` with Node.js 24. This sets the project path for links, search, images, fonts, sharing and feeds. Publish the **contents** of `dist/`, including `.nojekyll`, to the root of `gh-pages`. Editing `main` alone does not update the live site.

The regular `npm run build` command keeps the original site's address for deployments outside GitHub Pages.
