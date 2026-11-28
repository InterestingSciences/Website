/* Contact page: returns visitors here after sending, and shows a thank-you note */
(function () {
  "use strict";
  if (new URLSearchParams(location.search).get("sent") === "1") document.getElementById("sent").hidden = false;
  if (/^https?:$/.test(location.protocol)) {
    var next = document.createElement("input");
    next.type = "hidden"; next.name = "_next";
    next.value = location.origin + location.pathname + "?sent=1";
    document.getElementById("contact-form").appendChild(next);
  } else {
    document.getElementById("local-note").hidden = false;
  }
})();
