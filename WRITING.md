# How to write a post

1. Run `npm run new -- "My post title"`. This makes a folder in `src/content/posts`. The folder name becomes the web address.
2. Put your main photo in that folder as `cover.jpg`, at least 1600 x 1000 pixels. If you skip this, a drawing is used.
3. Open `index.md`. Fill in the lines between the two `---`, then write the post under them.
4. Run `npm run dev` and open http://localhost:4321 to read it. Drafts show here but not on the live site.
5. Change `draft: true` to `draft: false`.
6. Run `npm run build`. If a line is missing or too long, the message tells you which one. Then upload your changes.

## The lines at the top

| Line | What it does |
| --- | --- |
| title | Page heading, up to 90 characters |
| seoTitle | Optional shorter title for Google, up to 60 characters |
| description | Text in Google, share cards and RSS, 40 to 160 characters |
| pubDate | Date as year-month-day. A future date stays hidden until you build the site on or after that day |
| updatedDate | Add it when you make a real change to an old post |
| category | One of: city-guides, itineraries, food, stories, planning |
| tags | Up to about 5 words, such as ["food", "trains"] |
| writer | One of: jeanie-s-life-travel-adventures |
| cover, coverAlt | Main picture, and a description of it for people who cannot see it |
| featured | true puts the newest featured post at the top of the home page |
| draft | true keeps the post off the live site |
| country, city, days, budget, bestTime | Optional trip facts, shown in a box under the picture |

## Writing in Markdown

- `## Heading` starts a section. Headings also build the list of contents.
- `**bold**`, `*italic*` and `[link text](https://example.com)`
- `![Describe the photo](./photo.jpg)` adds a photo from the same folder
- `> A line worth quoting` makes a pull quote

## Suggested outlines

**City guide:** Why go, Getting there and around, Where to stay, What to do, Where to eat, Good to know.

**Itinerary:** The plan at a glance, Day 1, Day 2, Day 3, What it cost, What I would change.

**Food guide:** Start with these dishes, Where to find them, How to order, Dietary notes.

**Stay review:** The short version, The room, Food and service, The area, Price and booking.

**Travel story:** Where it began, What happened, Who I met, What stayed with me.

**Packing list:** The bag, Clothes, Toiletries and medicine, Electronics, What I left at home.

To add a category or a writer, edit `src/site.ts`.
