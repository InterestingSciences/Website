/* Weekly Digest page: latest issue and archive */
(function () {
  "use strict";
  var U = window.Util, issues = (window.SITE_DATA || {}).digest;
  U.fill("latest-digest", issues, function (list) {
    var latest = U.newestFirst(list)[0];
    return latest ? U.digestPanel(latest, false) : '<p class="empty">The first issue has not been published yet.</p>';
  });
  U.fill("archive", issues, function (list) {
    if (!list.length) return '<p class="empty">No issues yet.</p>';
    return '<ol class="archive" reversed>' + U.newestFirst(list).map(function (d) {
      return '<li><p><a href="' + U.issueUrl(d) + '">Issue ' + U.esc(d.number) + "</a> " + (d.sample ? U.SAMPLE : "") + "</p>" +
             "<p>" + U.formatDate(d.date) + "</p><p>" + U.esc(d.intro) + "</p></li>";
    }).join("") + "</ol>";
  });
})();
