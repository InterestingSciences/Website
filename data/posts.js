/* =====================================================================
   BLOG POSTS
   To add a post: copy one whole block, from { to }, paste it at the TOP
   of the list, and change the text. Keep the comma after each }.
   Write text between backticks `like this`, so you can freely use
   apostrophes and "quote marks" inside it.

   id           short unique name, lowercase with hyphens (used in the link)
   sample       true shows a "Sample" label. Use false for real posts.
   date         `YYYY-MM-DD` or `[Publish date]`
   category     Astronomy, Physics, Chemistry, Biology, Technology or Environment
   readingTime  leave `` and the site works it out from the body
   cover        picture shown on the card and at the top of the post, or null:
                { src: `assets/images/blog/photo.jpg`, alt: `What it shows`, credit: `Who made it, licence` }
   body         the article, one item per line, separated by commas:
                `A paragraph.`
                `## A subheading`
                [ `First bullet`, `Second bullet` ]
                { src: `assets/images/blog/photo.jpg`, alt: `What it shows`, caption: `Caption`, credit: `Credit` }
   references   [ { text: `Author, title, publisher`, url: `https://...` } ]
   ===================================================================== */
window.SITE_DATA = window.SITE_DATA || {};
window.SITE_DATA.posts = [
  {
    id: `sample-astronomy`,
    sample: true,
    title: `[Astronomy post title]`,
    author: `[Author name]`,
    date: `[Publish date]`,
    category: `Astronomy`,
    readingTime: `[Reading time]`,
    summary: `[One or two sentences that tell readers what this post explains.]`,
    cover: null,
    body: [
      `[Opening paragraph: introduce the question this post answers and why it is interesting.]`,
      `## [First subheading]`,
      `[Explain the main idea in plain language.]`,
      { src: ``, alt: `[What the image shows]`, caption: `[Image caption]`, credit: `[Image credit and licence]` },
      `## [Second subheading]`,
      [ `[First key point]`, `[Second key point]`, `[Third key point]` ],
      `[Closing paragraph.]`
    ],
    references: [ { text: `[Reference: author, title, publisher, year]`, url: `` } ]
  },
  {
    id: `sample-physics`,
    sample: true,
    title: `[Physics post title]`,
    author: `[Author name]`,
    date: `[Publish date]`,
    category: `Physics`,
    readingTime: `[Reading time]`,
    summary: `[One or two sentences that tell readers what this post explains.]`,
    cover: null,
    body: [
      `[Opening paragraph.]`,
      `## [Subheading]`,
      `[Explanation.]`,
      { src: ``, alt: `[What the image shows]`, caption: `[Image caption]`, credit: `[Image credit and licence]` }
    ],
    references: [ { text: `[Reference: author, title, publisher, year]`, url: `` } ]
  },
  {
    id: `sample-biology`,
    sample: true,
    title: `[Biology post title]`,
    author: `[Author name]`,
    date: `[Publish date]`,
    category: `Biology`,
    readingTime: `[Reading time]`,
    summary: `[One or two sentences that tell readers what this post explains.]`,
    cover: null,
    body: [ `[Opening paragraph.]`, `## [Subheading]`, `[Explanation.]` ],
    references: [ { text: `[Reference: author, title, publisher, year]`, url: `` } ]
  }
];
