/* Zerve download page — no dependencies, no network calls. */
(function () {
  "use strict";

  var root = document.documentElement;

  /* --- Download links ---------------------------------------------------- */
  var url = window.ZERVE_DOWNLOAD_URL;
  if (url) {
    var links = document.querySelectorAll(".js-download");
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute("href", url);
    }
  }

  /* --- Theme ------------------------------------------------------------- */
  var btn = document.querySelector(".theme-btn");
  if (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("zerve-theme", next); } catch (e) {}
    });
  }

  /* --- Which OS is this? ------------------------------------------------- */
  function detectOS() {
    var ua = navigator.userAgent || "";
    var plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    var s = (plat + " " + ua).toLowerCase();
    if (s.indexOf("win") !== -1) return "windows";
    if (s.indexOf("android") !== -1) return "android";
    if (s.indexOf("iphone") !== -1 || s.indexOf("ipad") !== -1 || s.indexOf("ipod") !== -1) return "ios";
    if (s.indexOf("mac") !== -1) return "macos";
    if (s.indexOf("linux") !== -1 || s.indexOf("x11") !== -1) return "linux";
    return "unknown";
  }

  var LABELS = { macos: "macOS", linux: "Linux", ios: "iOS", android: "Android", windows: "Windows", unknown: "—" };
  var os = detectOS();
  root.setAttribute("data-os", os);

  var ok = document.querySelector(".os-ok");
  var notice = document.querySelector(".os-notice");
  var nameEl = document.getElementById("os-name");

  if (os === "windows") {
    if (ok) ok.classList.add("is-visible");
  } else if (notice) {
    if (nameEl) nameEl.textContent = LABELS[os] || LABELS.unknown;
    notice.classList.add("is-visible");
  }

  /* --- Copy the checksum -------------------------------------------------- */
  var copies = document.querySelectorAll(".js-copy");
  for (var c = 0; c < copies.length; c++) {
    copies[c].addEventListener("click", function () {
      var el = this;
      var text = el.getAttribute("data-copy") || "";
      var done = el.getAttribute("data-copied") || "Copied";
      var label = el.querySelector("span");
      var original = label ? label.textContent : "";

      function flash() {
        el.classList.add("is-done");
        if (label) label.textContent = done;
        window.setTimeout(function () {
          el.classList.remove("is-done");
          if (label) label.textContent = original;
        }, 1800);
      }

      function fallback(value) {
        var ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); flash(); } catch (e) {}
        document.body.removeChild(ta);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(flash, function () { fallback(text); });
      } else {
        fallback(text);
      }
    });
  }
})();
