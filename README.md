# Jeanie’s Life & Travel Adventures

Collect moments, not souvenirs

[Read the blog](https://jeanies-life-travel-adventures.glacialdune256.chatgpt.site/) · [South Korea in pictures](https://jeanies-life-travel-adventures.glacialdune256.chatgpt.site/posts/south-korea-in-pictures/)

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
