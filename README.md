# Interesting Sciences website

Plain HTML, CSS and JavaScript. There is nothing to install or build.

## Folders

    index.html, about.html, events.html ...   the pages
    404.html                                  shown for missing addresses
    sitemap.xml                               list of pages for search engines
    data/                                     CONTENT YOU EDIT
      posts.js        blog posts
      digest.js       Weekly Digest issues (list of PDFs)
      events.js       events
      team.js         team cards on the About page
    assets/
      images/         logo and photos (blog/, events/, team/)
      digest/         Weekly Digest PDF files
      css/styles.css  design
      js/config.js    links, email and the Google Form link
      js/             other scripts (the shared header and footer are in layout.js)

To preview on your computer, unzip the folder and double-click `index.html`.
The contact form and the YouTube players may only work after publishing.

## Publish free on GitHub Pages

1. Create a free account at https://github.com.
2. Create a new repository, for example `interesting-sciences`. Choose **Public** (needed for free GitHub Pages).
3. In the repository, choose **Add file > Upload files**. Open the unzipped folder, select
   **everything inside it** and drag it onto the page. `index.html` must be at the top level,
   not inside another folder. Choose **Commit changes**.
4. Open **Settings > Pages**. Under **Build and deployment**, set **Source** to
   **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, and choose **Save**.
5. Wait a few minutes, then reload that page to see your web address, usually
   `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

Official help: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Finish setting up (once)

### 1. Add the logo
Replace `assets/images/logo.png` with your logo. Use the same file name, a square PNG
(512 x 512 pixels is plenty, ideally under 100 KB). It then appears in the header, footer,
browser tab and sharing previews. It is shown without cropping or stretching.

### 2. Add your web address
In each `.html` file and in `sitemap.xml`, replace
`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/` with your real address.
This is needed for social sharing previews and search engines.

### 3. Switch on the contact form
The form uses FormSubmit (https://formsubmit.co), a free service.

1. After publishing, send a test message from your Contact page.
2. FormSubmit emails an activation link to sciencesinteresting@gmail.com. Click it (check spam).
3. Send a second test and check that it arrives.

Your email address is visible in `contact.html`. FormSubmit may offer a coded alias in its
activation email; if so, you can put it in place of the address in the form's `action="..."` line.

### 4. Add the Google Form
1. Create a form at https://forms.google.com. Ask only for what you need.
2. Choose **Send**, copy the link.
3. Open `assets/js/config.js` and paste it here: `joinForm: "https://forms.gle/...",`

**Never put the WhatsApp invite link on the website, or in the form's confirmation message
if you want to approve people first.**

### 5. Replace the placeholders
Anything in [square brackets] needs your own text. Search the `data` folder and
`about.html`, `join.html` and `privacy.html`. Please read the community guidelines and the
Privacy Policy carefully and change them to match what you really do. They are drafts.

## Editing on GitHub

Open a file, choose the pencil icon, make your change and choose **Commit changes**.
The site updates after a few minutes.

Rules for the files in `data/`:

- Write text between backticks: `` `like this` ``. Apostrophes and quote marks are fine inside.
  Do not type a backtick or `${` inside the text.
- Every `{ ... }` block in a list is followed by a comma.
- Dates are written `YYYY-MM-DD` (year, month, day).
- If a section says "This content could not be loaded", a comma, bracket or backtick is
  missing. Undo your last change and try again.

## Add a blog post (`data/posts.js`)

Paste this just below `window.SITE_DATA.posts = [` and change it:

```js
  {
    id: `short-unique-name`,
    sample: false,
    title: `Title of the post`,
    author: `Author name`,
    date: `YYYY-MM-DD`,
    category: `Astronomy`,
    readingTime: ``,
    summary: `One or two sentences.`,
    cover: null,
    body: [
      `First paragraph.`,
      `## A subheading`,
      `Another paragraph.`,
      [ `A bullet point`, `Another bullet point` ],
      { src: `assets/images/blog/photo.jpg`, alt: `What the picture shows`, caption: `Caption`, credit: `Photographer, licence` }
    ],
    references: [
      { text: `Author, title, publisher, year`, url: `https://example.org/page` }
    ]
  },
```

- Categories: Astronomy, Physics, Chemistry, Biology, Technology, Environment (spelt exactly so).
- Leave `readingTime` empty and it is worked out for you.
- For a card picture, replace `cover: null` with
  `cover: { src: `assets/images/blog/photo.jpg`, alt: `...`, credit: `...` },`
- When you publish real posts, delete the sample blocks.

## Add a Weekly Digest issue (a PDF)

1. Save your issue as a PDF, for example `issue-1.pdf`. Keep it small (about 5 MB or less).
   In your writing app, keep the source links clickable and check them in the finished PDF.
2. Upload it to the `assets/digest/` folder (**Add file > Upload files**).
3. In `data/digest.js`, paste this just below `window.SITE_DATA.digest = [`:

```js
  {
    sample: false,
    number: `1`,
    date: `YYYY-MM-DD`,
    summary: `One line about this issue.`,
    pdf: `assets/digest/issue-1.pdf`
  },
```

**Read this issue** then opens the newest PDF, and the issue joins the **All issues** list.
When you publish your first real issue, delete the sample block and `sample-issue.pdf`.

## Add an event (`data/events.js`)

```js
  {
    id: `short-unique-name`,
    title: `Event name`,
    date: `YYYY-MM-DD`,
    when: `upcoming`,
    time: `Time, with IST`,
    place: `Venue or Online`,
    description: `What will happen.`,
    photos: [],
    recordingUrl: ``
  },
```

An event moves to "Past events" by itself after its date. Then add the recording link and photos:

```js
    photos: [ { src: `assets/images/events/photo-1.jpg`, alt: `What the photo shows`, credit: `Name` } ],
```

Delete the `[Event name]` placeholder block when you add a real upcoming event, or when none is planned.

## Add a team member (`data/team.js`)

Copy one line, change the name, role and bio, and optionally set
`photo: `assets/images/team/name.jpg``. Ask each person before publishing their name or photo.

## Pictures

- Resize before uploading: about 1200 pixels wide for articles and events, 400 x 400 for team photos.
- Compress to roughly 200 KB or less, for example with https://squoosh.app.
- File names are case-sensitive. Use lowercase with hyphens, such as `moon-photo.jpg`.
- Use only pictures you took or are allowed to use, and always give credit.
- Always describe the picture in `alt` for people using screen readers.

## Good to know

- The header and footer are written once, in `assets/js/layout.js`. The menu items and social
  links are in `assets/js/config.js`. A few links are also written inside the pages themselves.
- Blog posts share one page (`post.html`). So when someone shares a single post on social media,
  the preview shows general site text rather than that post's title. To list a post for search
  engines, add its address to `sitemap.xml`.
- Pages that show content from `data/` need JavaScript switched on.
