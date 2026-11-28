/* Join Us page: switches the button on once a Google Form link is set in config.js */
(function () {
  "use strict";
  var url = String(window.SITE.joinForm || "").trim();
  if (!/^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/)/.test(url)) return;
  var button = document.getElementById("join-button");
  button.href = url;
  button.removeAttribute("aria-disabled");
  button.textContent = "Fill in the joining form";
  document.getElementById("join-pending").hidden = true;
})();
