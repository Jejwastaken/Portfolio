/* Gallery logic. Content is in works.js — you normally never need to edit this file. */
(function () {
  "use strict";

  var CATEGORIES = [
    { value: "video", label: "Video" },
    { value: "UI Design", label: "UI Design" },
    { value: "code", label: "Code" },
    { value: "photo", label: "Photography" },
    { value: "illustration", label: "Illustration" },
    { value: "other", label: "Other" },
  ];
  var TABS = [{ value: "all", label: "All" }].concat(CATEGORIES.filter(function (c) { return c.value !== "other"; }));

  function categoryLabel(v) {
    var c = CATEGORIES.find(function (c) { return c.value === v; });
    return c ? c.label : "Other";
  }

  /* ---------- turning a pasted link or file into something to show ---------- */

  function youtubeId(url) {
    try {
      var u = new URL(url);
      var host = u.hostname.replace(/^www\.|^m\./, "");
      if (host === "youtu.be") return u.pathname.slice(1).split("/")[0] || null;
      if (host === "youtube.com" || host === "youtube-nocookie.com") {
        if (u.searchParams.get("v")) return u.searchParams.get("v");
        var m = u.pathname.match(/^\/(shorts|embed|live)\/([\w-]+)/);
        if (m) return m[2] || null;
      }
    } catch (e) {}
    return null;
  }

  // Returns { type: "image" | "video" | "youtube" | "none", url, youtubeId }
  function parseMedia(raw) {
    var none = { type: "none", url: null, youtubeId: null };
    var value = typeof raw === "string" ? raw.trim() : "";
    if (!value) return none;
    var isVideoFile = function (path) { return /\.(mp4|webm|mov)(\?|$)/i.test(path); };
    if (!/^https?:\/\//i.test(value)) {
      // a file in this folder, e.g. media/poster.jpg
      return { type: isVideoFile(value) ? "video" : "image", url: value, youtubeId: null };
    }
    var id = youtubeId(value);
    if (id) return { type: "youtube", url: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", youtubeId: id };
    var u;
    try { u = new URL(value); } catch (e) { return none; }
    var host = u.hostname.replace(/^www\./, "");
    if (host === "imgur.com" || host === "m.imgur.com") {
      if (/^\/(a|gallery)\//.test(u.pathname)) return none; // albums cannot be shown
      var imgId = u.pathname.slice(1).split(/[/.]/)[0];
      return imgId ? { type: "image", url: "https://i.imgur.com/" + imgId + ".jpg", youtubeId: null } : none;
    }
    if (isVideoFile(u.pathname)) return { type: "video", url: value, youtubeId: null };
    if (host === "i.imgur.com" && /\.gifv$/i.test(u.pathname)) return { type: "video", url: value.replace(/\.gifv$/i, ".mp4"), youtubeId: null };
    return { type: "image", url: value, youtubeId: null };
  }

  function safeLink(raw) {
    var value = typeof raw === "string" ? raw.trim() : "";
    return /^https?:\/\//i.test(value) ? value : null;
  }

  /* ---------- small helpers ---------- */

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else if (attrs[k] === true) node.setAttribute(k, "");
      else if (attrs[k] !== false && attrs[k] != null) node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  var ICONS = {
    play: '<path d="M6 4l14 8-14 8z" fill="currentColor"/>',
    arrow: '<path d="M7 17L17 7M8 7h9v9"/>',
    code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/>',
    external: '<path d="M15 3h6v6M10 14L21 3M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>',
    close: '<path d="M18 6L6 18M6 6l12 12"/>',
  };
  function icon(name, size) {
    var span = document.createElement("span");
    span.className = "icon";
    span.innerHTML = '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + "</svg>";
    return span;
  }

  /* ---------- data ---------- */

  var site = typeof SITE === "object" && SITE ? SITE : {};
  var works = (Array.isArray(typeof WORKS === "undefined" ? null : WORKS) ? WORKS : [])
    .filter(function (w) { return w && typeof w.title === "string" && w.title.trim(); })
    .map(function (w) {
      var known = CATEGORIES.some(function (c) { return c.value === w.category; });
      return {
        title: w.title.trim(),
        description: typeof w.description === "string" ? w.description : "",
        category: known ? w.category : "other",
        media: parseMedia(w.media),
        link: safeLink(w.link),
      };
    });

  /* ---------- site text ---------- */

  function fillSite() {
    var name = site.name || "Alex Silva";
    var values = { name: name, "first-name": name.split(" ")[0], role: site.role, tagline: site.tagline, email: site.email };
    document.querySelectorAll("[data-site]").forEach(function (node) {
      var key = node.getAttribute("data-site");
      if (key === "mailto") {
        if (site.email) node.setAttribute("href", "mailto:" + site.email);
      } else if (key === "gmail-compose") {
        if (site.email) {
          node.setAttribute("href", "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(site.email));
        }
      } else if (values[key]) {
        node.textContent = values[key];
      }
    });
    document.getElementById("year").textContent = String(new Date().getFullYear());
    if (site.name && site.role) document.title = site.name + "'s works — " + site.role;
  }

  /* ---------- tabs ---------- */

  function currentTab() {
    var tab = new URLSearchParams(window.location.search).get("tab");
    return TABS.some(function (t) { return t.value === tab; }) ? tab : "all";
  }

  function renderTabs(active) {
    var nav = document.getElementById("tabs");
    nav.textContent = "";
    TABS.forEach(function (t) {
      var count = t.value === "all" ? works.length : works.filter(function (w) { return w.category === t.value; }).length;
      var button = el("button", { type: "button", class: "tab" + (t.value === active ? " is-active" : ""), "aria-current": t.value === active ? "page" : null, text: t.label });
      if (count > 0) { button.appendChild(document.createTextNode(" ")); button.appendChild(el("span", { class: "tab-count", text: String(count) })); }
      button.addEventListener("click", function () {
        var url = new URL(window.location.href);
        url.searchParams.set("tab", t.value);
        window.history.replaceState(null, "", url);
        render();
      });
      nav.appendChild(button);
    });
  }

  /* ---------- gallery ---------- */

  function tile(work) {
    var button = el("button", { type: "button", class: "tile" });
    var frame = el("div", { class: "tile-frame" });
    var m = work.media;
    if (m.type === "image" || m.type === "youtube") {
      frame.appendChild(el("img", { src: m.url, alt: work.title, loading: "lazy", referrerpolicy: "no-referrer" }));
    } else if (m.type === "video") {
      frame.appendChild(el("video", { src: m.url, preload: "metadata", muted: true, playsinline: true }));
    }
    if (m.type === "video" || m.type === "youtube") frame.appendChild(el("span", { class: "tile-play" }, [icon("play", 14)]));
    if (m.type === "none") {
      frame.appendChild(el("div", { class: "tile-text" }, [
        el("div", { class: "tile-text-top" }, [el("span", { class: "eyebrow sky", text: categoryLabel(work.category) }), work.link ? icon("arrow", 16) : null]),
        el("p", { class: "tile-text-title", text: work.title }),
        el("span", { class: "tile-text-open" }, [icon(work.category === "code" ? "code" : "globe", 14), document.createTextNode("Open")]),
      ]));
    } else {
      button.appendChild(el("div", { class: "tile-caption" }, [
        el("p", { class: "eyebrow sky", text: categoryLabel(work.category) }),
        el("p", { class: "tile-caption-title", text: work.title }),
      ]));
    }
    button.insertBefore(frame, button.firstChild);
    button.addEventListener("click", function () { openLightbox(work, button); });
    return button;
  }

  function render() {
    var tab = currentTab();
    renderTabs(tab);
    var shown = tab === "all" ? works : works.filter(function (w) { return w.category === tab; });
    var gallery = document.getElementById("gallery");
    var empty = document.getElementById("empty");
    gallery.textContent = "";
    shown.forEach(function (w) { gallery.appendChild(tile(w)); });
    gallery.hidden = shown.length === 0;
    empty.hidden = shown.length !== 0;
    document.getElementById("empty-text").textContent =
      tab === "all" ? "New work is on the way." : "No " + categoryLabel(tab).toLowerCase() + " yet. Check another tab.";
  }

  /* ---------- lightbox ---------- */

  var lightbox = document.getElementById("lightbox");
  var returnFocus = null;

  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.textContent = ""; // also stops any playing video
    document.body.classList.remove("no-scroll");
    if (returnFocus) returnFocus.focus();
    returnFocus = null;
  }

  function openLightbox(work, from) {
    returnFocus = from;
    var m = work.media;
    var media = el("div", { class: "lightbox-media" });
    if (m.type === "image") media.appendChild(el("img", { src: m.url, alt: work.title, referrerpolicy: "no-referrer" }));
    if (m.type === "youtube") media.appendChild(el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(m.youtubeId) + "?autoplay=1", title: work.title, allow: "autoplay; encrypted-media; picture-in-picture", allowfullscreen: true }));
    if (m.type === "video") media.appendChild(el("video", { src: m.url, controls: true, autoplay: true }));
    if (m.type === "none") media.appendChild(el("div", { class: "lightbox-text" }, [
      el("span", { class: "eyebrow sky", text: categoryLabel(work.category) }),
      el("p", { class: "lightbox-text-title", text: work.title }),
    ]));
    var close = el("button", { type: "button", class: "lightbox-close", "aria-label": "Close" }, [icon("close", 20)]);
    close.addEventListener("click", closeLightbox);
    media.appendChild(close);

    var body = el("div", { class: "lightbox-body" }, [
      el("span", { class: "eyebrow sky", text: categoryLabel(work.category) }),
      el("h3", { text: work.title }),
      work.description ? el("p", { class: "lightbox-description", text: work.description }) : null,
    ]);
    if (work.link) {
      var a = el("a", { class: "lightbox-link", href: work.link, target: "_blank", rel: "noopener noreferrer" }, [document.createTextNode("View project"), icon("external", 16)]);
      body.appendChild(a);
    }
    var panel = el("div", { class: "lightbox-panel", role: "dialog", "aria-modal": "true", "aria-label": work.title }, [media, body]);
    lightbox.textContent = "";
    lightbox.appendChild(panel);
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    close.focus();
  }

  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lightbox.hidden) closeLightbox(); });

  /*fillSite();
  render();*/

  var contactForm = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var submitBtn = contactForm.querySelector('button[type="submit"]');
      if (formStatus) formStatus.textContent = "Sending...";
      if (submitBtn) submitBtn.disabled = true;

      fetch(contactForm.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(contactForm),
      })
      
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data.success) {
            contactForm.reset();
            if (formStatus) formStatus.textContent = "Sent — I'll get back to you soon.";
          } else {
            if (formStatus) formStatus.textContent = data.message || "Couldn't send message. Try emailing directly.";
          }
        })
        .catch(function () {
          if (formStatus) formStatus.textContent = "Couldn't send message. Try emailing directly.";
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }

  fillSite();
  render();

})();
