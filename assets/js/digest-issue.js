/* Single digest issue: digest-issue.html?id=... (no id shows the latest) */
(function () {
  "use strict";
  var U = window.Util, issues = (window.SITE_DATA || {}).digest, id = U.param("id");

  U.fill("issue", issues, function (list) {
    var sorted = U.newestFirst(list);   /* newest first */
    var i = id ? sorted.map(function (d) { return d.id; }).indexOf(id) : 0;
    var d = sorted[i];
    if (!d) return '<h1>Issue not found</h1><p>This issue may have been moved or removed.</p><p><a class="button" href="digest.html">See all issues</a></p>';
    document.title = "Weekly Digest, Issue " + d.number + " | Interesting Sciences";
    document.querySelector('meta[name="description"]').content = d.intro;

    var sections = U.DIGEST_SECTIONS.map(function (s) {
      var items = (d[s[0]] || []).map(function (n) {
        var url = U.safeUrl(n.sourceUrl);
        return '<article class="news"><h3>' + U.esc(n.headline) + "</h3><p>" + U.esc(n.summary) + "</p><p>Source: " +
          (url ? '<a href="' + url + '">' + U.esc(n.sourceName || n.sourceUrl) + "</a>"
               : U.esc(n.sourceName) + ' <span class="muted">[Source link needed]</span>') + "</p></article>";
      }).join("");
      return '<section aria-labelledby="' + s[0] + '"><h2 id="' + s[0] + '">' + s[1] + "</h2>" + (items || "<p>Nothing this week.</p>") + "</section>";
    }).join("");

    function page(issue, label, none) {
      return issue ? '<a href="' + U.issueUrl(issue) + '"><strong>' + label + "</strong>Issue " + U.esc(issue.number) + "</a>" : "<span>" + none + "</span>";
    }
    return '<p class="card-top"><a href="digest.html">Weekly Digest</a>' + (d.sample ? U.SAMPLE : "") + "</p>" +
      "<h1>Interesting Sciences Weekly Digest, Issue " + U.esc(d.number) + "</h1>" +
      '<p class="byline"><span>' + U.formatDate(d.date) + "</span></p><p>" + U.esc(d.intro) + "</p>" +
      '<nav aria-label="In this issue"><ul class="contents">' + U.DIGEST_SECTIONS.map(function (s) { return '<li><a href="#' + s[0] + '">' + s[1] + "</a></li>"; }).join("") + "</ul></nav>" +
      sections +
      '<nav class="pager" aria-label="Other issues">' + page(sorted[i + 1], "Previous issue", "This is the first issue.") +
        page(sorted[i - 1], "Next issue", "This is the latest issue.") + "</nav>";
  });
  var target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
})();
