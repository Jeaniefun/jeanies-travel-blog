// Everything about the blog that you may want to change is in this file.
export const SITE = {
  "name": "Jeanie's Life & Travel Adventures",
  "tagline": "Collect moments, not souvenirs",
  "description": "Extraordinary travel and life experiences, beautiful sceneries & great food, recommendations for adventures and travel lovers",
  "url": "https://jeanies-life-travel-adventures.glacialdune256.chatgpt.site",
  "about": "This blog is about travelling experiences, both packaged and free & easy:  You will find beautiful scenery, extraordinary places, fun things to do, and useful itinerary for your travel explorations.",
  "lang": "en-SG",
  "locale": "en_SG",
  "timeZone": "Asia/Singapore",
  "postsPerPage": 9,
  "rssItems": 20
};

export const NAV = [
  {
    "name": "City guides",
    "href": "/category/city-guides/"
  },
  {
    "name": "Itineraries",
    "href": "/category/itineraries/"
  },
  {
    "name": "Food",
    "href": "/category/food/"
  },
  {
    "name": "Stories",
    "href": "/category/stories/"
  },
  {
    "name": "Places",
    "href": "/places/"
  },
  {
    "name": "About",
    "href": "/about/"
  },
  {
    "name": "Search",
    "href": "/search/"
  }
];

export const SOCIAL: { name: string; url: string }[] = [];

// The short name on the left goes in each post: category: city-guides
export const CATEGORIES: Record<string, { name: string; description: string }> = {
  "city-guides": {
    "name": "City guides",
    "description": "Where to stay, walk and eat in one city."
  },
  "itineraries": {
    "name": "Itineraries",
    "description": "Day-by-day plans you can follow."
  },
  "food": {
    "name": "Food",
    "description": "What to order and how to order it."
  },
  "stories": {
    "name": "Stories",
    "description": "Longer reads from the road."
  },
  "planning": {
    "name": "Planning",
    "description": "Packing, transport and booking tips."
  }
};

// The first writer is used when a post does not name one
export const WRITERS: Record<string, { name: string; type: 'Person' | 'Organization'; bio: string }> = {
  "jeanie-s-life-travel-adventures": {
    "name": "Jeanie's Life & Travel Adventures",
    "type": "Organization",
    "bio": "A travel lover who believes strongly in living life to the fullest, appreciate the small things in life, and find joy in everyday experience"
  }
};
