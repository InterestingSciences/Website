/* Events page */
(function () {
  "use strict";
  var U = window.Util, events = (window.SITE_DATA || {}).events;
  U.fill("upcoming", events, function (list) {
    var items = list.filter(U.isUpcoming).sort(U.soonestFirst);
    return items.length ? items.map(U.eventCard).join("")
      : '<p class="empty">The next event has not been announced yet. Subscribe on YouTube or follow us on X to hear about it.</p>';
  });
  U.fill("past", events, function (list) {
    var items = U.newestFirst(list.filter(function (e) { return !U.isUpcoming(e); }));
    return items.length ? items.map(U.eventCard).join("") : '<p class="empty">No past events are listed yet.</p>';
  });
  /* Jump to a linked event once the cards exist */
  var target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
})();
