/* =====================================================================
   INTERESTING SCIENCES WEEKLY DIGEST
   To add an issue: copy one whole issue, from  {  to its matching  },
   paste it at the TOP of the list, and change the text.
   Keep the comma after each issue.
   Write text between backticks `like this`.

   id       short unique name, for example `issue-12`
   sample   true shows a "Sample" label. Use false for real issues.
   number   the issue number, for example `12`
   date     `YYYY-MM-DD` or `[Issue date]`

   Each section is a list of news items. Copy an item line to add more.
   EVERY item needs sourceName and sourceUrl (a link to the original source).
   An empty section looks like this:  sky: [],
   ===================================================================== */
window.SITE_DATA = window.SITE_DATA || {};
window.SITE_DATA.digest = [
  {
    id: `sample-issue`,
    sample: true,
    number: `[Latest number]`,
    date: `[Issue date]`,
    intro: `[A short note introducing this week's issue.]`,
    topNews: [
      { headline: `[News headline]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` },
      { headline: `[Second news headline]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` }
    ],
    discovery: [
      { headline: `[Discovery headline]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` }
    ],
    sky: [
      { headline: `[Sky event]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` }
    ],
    india: [
      { headline: `[Story from India]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` }
    ],
    community: [
      { headline: `[Community highlight]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` }
    ]
  },
  {
    id: `sample-issue-earlier`,
    sample: true,
    number: `[Earlier number]`,
    date: `[Issue date]`,
    intro: `[A short note introducing this week's issue.]`,
    topNews: [
      { headline: `[News headline]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` },
      { headline: `[Second news headline]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` }
    ],
    discovery: [
      { headline: `[Discovery headline]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` }
    ],
    sky: [
      { headline: `[Sky event]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` }
    ],
    india: [
      { headline: `[Story from India]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` }
    ],
    community: [
      { headline: `[Community highlight]`, summary: `[Two or three sentences in plain language.]`, sourceName: `[Source name]`, sourceUrl: `` }
    ]
  }
];
