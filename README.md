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

### Prompt for researching the news

Use this first, with an AI agent that can browse the web. Replace `[START DATE]` and
`[END DATE]` (for Issue 2: 29 November 2026 and 5 December 2026). Then open every link
and check the facts yourself before you use the results for the PDF.

```text
You are a science news researcher for "Interesting Sciences", a non-profit science outreach group in India. Your only task is to find and verify news. Do not write the digest, add opinions, design anything or create a PDF.

PERIOD
News published from [START DATE] to [END DATE].

WHAT TO FIND
1. Top Science News: 5 to 7 important stories from around the world, covering a mix of Astronomy, Physics, Chemistry, Biology, Technology and Environment.
2. Discovery of the Week candidates: 3 significant new research findings, each backed by a published paper or an official research announcement.
3. Sky This Week: events in the 7 days after [END DATE] that can be seen from India (Moon phases, planets, meteor showers, conjunctions, eclipses, visible spacecraft passes). Give date and time in IST, direction, whether it is visible to the naked eye, and any location limits.
4. Science from India: 4 to 6 stories about research, missions or discoveries by Indian scientists and institutions.

SOURCES, IN ORDER OF PREFERENCE
1. Primary: peer-reviewed journals and official releases from space agencies, universities, research institutes and government bodies (for example ISRO, DST, PIB, IISc, TIFR, NASA, ESA, CERN, Nature, Science).
2. Established science journalism, only to support or explain a primary source.
Do not use social media posts, anonymous blogs, content farms or AI-generated pages.

VERIFICATION RULES
- Open every link and read the page before listing it. Never guess, build or recall a URL from memory.
- Confirm the publication date is inside the period. For Sky This Week, confirm the event date instead.
- Check every number, name and date against the source.
- Find the original paper or announcement for each research story. If you cannot, say so.
- Label preprints "Preprint, not yet peer-reviewed". Label planned missions and early results as such.
- Report claims carefully. Do not exaggerate ("may" must not become "will").
- If sources disagree, state the disagreement.
- Never invent a story, quote, statistic or source. If you find fewer items than requested, give fewer and say why.
- List each story only once.

OUTPUT FORMAT
Group items under the four headings, most important first. For each item:

Headline: (clear, factual, in your own words)
Category:
Publication date: (or event date and time in IST)
Summary: (2 to 3 sentences in plain English, in your own words)
Why it matters: (1 sentence)
Source name:
Source link: (full URL of the exact page)
Primary source link: (paper or official release, or "Not found")
Status: (Peer-reviewed / Preprint / Official announcement / News report / Predicted sky event)
Notes: (uncertainties, paywall, conflicting reports, or "None")

End with a short list of anything you could not verify, kept separate from the main items.
```

### Prompt for making the Digest PDF

Give this to an AI agent together with the logo and the verified research notes. Each week,
change only the lines under `ISSUE DETAILS` (and `Community Highlights` if you have any).
The example below is for Issue 2.

```text
You are the designer and copy editor of the "Interesting Sciences Weekly Digest". Using only the attached research notes and logo, produce a finished PDF of no more than 2 A4 portrait pages.

ISSUE DETAILS
Title: Interesting Sciences Weekly Digest
Issue: 2
Issue date: 6 December 2026
News period: 29 November–5 December 2026
Sky This Week: 6–12 December 2026
File name: issue-2.pdf

CONTENT RULES
- Use only facts and links from the research notes. Do not add news, numbers, quotes or links.
- Leave out anything listed as unverified, lacking a source link or dated outside its period.
- Edit for plain, clear English. Do not exaggerate. Keep labels such as "Preprint, not yet peer-reviewed".
- Every item must show its source name as a clickable link to the exact source page.
- If something is missing or looks wrong, tell me. Do not fill the gap yourself.
- Never include a WhatsApp invite link or anyone's phone number.

STRUCTURE (in this order)
Page 1
- Masthead: logo, title, issue number, issue date and news period
- A 2-sentence introduction
- Top Science News: 4 items, about 50 words each
- Discovery of the Week: 1 item, about 100 words, slightly highlighted
Page 2
- Sky This Week: up to 5 events in a compact table (date, time in IST, what to see, direction, source)
- Science from India: 3 items, about 50 words each
- Community Highlights: include only if I supply them below. Otherwise omit the section.
- Footer: "Explore • Learn • Inspire", "A non-profit science outreach initiative", YouTube https://www.youtube.com/@InterestingSciences, X https://x.com/SciInteresting, email sciencesinteresting@gmail.com

Community Highlights: [Add here, or leave blank]

DESIGN
- Minimal and official, like a scientific institution's bulletin, with generous margins and clear hierarchy.
- Colours: navy #0B1F4D (masthead and headings), green #1E6B2C (links), gold #F2B84B (small highlights only), white and light grey #F5F7FA.
- Font: Source Sans 3, with Noto Sans for Indian languages. Embed the fonts.
- Body text at least 10.5 pt; nothing smaller than 9 pt. Single or two columns, whichever reads better on a phone.
- Place the logo in the masthead without redrawing, recolouring, cropping or stretching it. If it is not attached, stop and ask for it.
- No photos or illustrations unless I supply them with credits.
- Small "Issue 2" and page numbers on each page.

If the content does not fit, shorten the text or drop the least important item. Never shrink text below the minimum or add a third page.

FINAL CHECKS
Confirm: 2 pages or fewer; all links clickable and matching the research notes; no clipped or overlapping text; dates and issue number correct; file under 5 MB; PDF title set to "Interesting Sciences Weekly Digest - Issue 2". Then give me the PDF and a short list of anything omitted or doubtful, plus a one-line summary of the issue for the website.
```

Each week: raise the issue number (also in "Small Issue ..." and the PDF title), move the dates
on by one week, and rename the file (`issue-3.pdf`, and so on). "Sky This Week" covers the
7 days after the issue date.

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
