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
    sample: true,
    number: `[Number]`,
    date: `[Issue date]`,
    summary: `[One line about this issue.]`,
    pdf: `assets/digest/sample-issue.pdf`
  }
];
