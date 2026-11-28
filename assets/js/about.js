/* About page: team cards */
(function () {
  "use strict";
  var U = window.Util;
  U.fill("team", (window.SITE_DATA || {}).team, function (team) {
    return team.map(function (m) {
      var photo = U.safeUrl(m.photo);
      return '<article class="person">' +
        (photo ? '<img src="' + photo + '" alt="Photo of ' + U.esc(m.name) + '" width="112" height="112" loading="lazy" decoding="async">'
               : '<div class="placeholder" aria-hidden="true">[Photo]</div>') +
        "<h3>" + U.esc(m.name) + '</h3><p class="category">' + U.esc(m.role) + "</p><p>" + U.esc(m.bio) + "</p></article>";
    }).join("");
  });
})();
