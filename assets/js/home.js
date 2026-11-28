/* Home page */
(function () {
  "use strict";
  var U = window.Util, D = window.SITE_DATA || {};

  U.fill("next-event", D.events, function (events) {
    var next = events.filter(U.isUpcoming).sort(U.soonestFirst)[0];
    return next ? U.eventCard(next)
      : '<p class="empty">The next event has not been announced yet. Subscribe on YouTube or follow us on X to hear about it.</p>';
  });
  U.fill("latest-posts", D.posts, function (posts) {
    if (!posts.length) return '<p class="empty">No posts have been published yet.</p>';
    return U.newestFirst(posts).slice(0, 3).map(function (p) { return U.postCard(p); }).join("");
  });
  U.fill("latest-digest", D.digest, function (issues) {
    var latest = U.newestFirst(issues)[0];
    return latest ? U.digestButtons(latest, "digest.html#all-issues").replace("Read this issue", "Read latest issue") : '<p class="empty">The first issue has not been published yet.</p>';
  });
})();
