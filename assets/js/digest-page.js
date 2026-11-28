/* Weekly Digest page: buttons for the latest issue, then the list of all issues */
(function () {
  "use strict";
  var U = window.Util, issues = (window.SITE_DATA || {}).digest;
  U.fill("latest-digest", issues, function (list) {
    var latest = U.newestFirst(list)[0];
    return latest ? U.digestButtons(latest, "#all-issues") : '<p class="empty">The first issue has not been published yet.</p>';
  });
  U.fill("archive", issues, function (list) {
    if (!list.length) return '<p class="empty">No issues yet.</p>';
    return '<ol class="archive" reversed>' + U.newestFirst(list).map(function (d) {
      var pdf = U.safeUrl(d.pdf), name = "Issue " + U.esc(d.number);
      return "<li><p>" + (pdf ? '<a href="' + pdf + '">' + name + '<span class="visually-hidden"> (PDF)</span></a>' : name + " [PDF not added yet]") +
                          " " + (d.sample ? U.SAMPLE : "") + "</p><p>" + U.formatDate(d.date) + "</p><p>" + U.esc(d.summary) + "</p>" +
                          (pdf ? '<p><a class="button button-outline" href="' + pdf + '">Read this issue<span class="visually-hidden">: ' + name + ' (PDF)</span></a></p>' : "") + "</li>";
    }).join("") + "</ol>";
  });
  /* Arriving from the Home page: scroll to the list once it has been filled in */
  if (location.hash === "#all-issues") document.getElementById("all-issues").scrollIntoView();
})();
