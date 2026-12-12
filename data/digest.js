/* =====================================================================
   INTERESTING SCIENCES WEEKLY DIGEST (each issue is a PDF)
   To add an issue:
   1. Put the PDF in the folder  assets/digest/  (for example issue-1.pdf).
   2. Copy one whole block, from { to }, paste it at the TOP of the list,
      and change the text. Keep the comma after each }.
   Write text between backticks `like this`.

   sample   true shows a "Sample" label. Use false for real issues.
   number   the issue number, for example `1`
   date     `YYYY-MM-DD` or `[Issue date]`
   summary  one short line shown in the list of all issues, or ``
   pdf      the file, for example `assets/digest/issue-1.pdf`
            (the name must match exactly, including capital letters)
   ===================================================================== */
window.SITE_DATA = window.SITE_DATA || {};
window.SITE_DATA.digest = [
  {
    sample: false,
    number: `1`,
    date: `2026-11-29`,
    summary: `A very primitive early galaxy seen by Webb, a chip that makes ultraviolet light, the week's night sky, and three stories from Indian science.`,
    pdf: `assets/digest/issue-1.pdf`
  },
  {
    sample: false,
    number: `2`,
    date: `2026-12-06`,
    summary: `Bennu asteroid phosphorus, Europe's summer costs, Kuno cheetah cubs and this week's sky from India.`,
    pdf: `assets/digest/issue-2.pdf`
  },
  {
    sample: false,
    number: `3`,
    date: `2026-12-13`,
    summary: `Two spacecraft at Mercury, Roman telescope in orbit, deep-sea volcanic rocks, and the Geminids.`,
    pdf: `assets/digest/issue-3.pdf`
  }
];
