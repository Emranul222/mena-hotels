/* MENA Hotels & Resorts — interactions
   The motion follows the group's existing hotel site (MENA Plaza):
     · headings: every character rises 100px and fades in (1.2s, power4.out, 0.05s apart)
     · content: fades up 30px (1s, ease-out), children 0.2s apart, starting 0.3s after entry
     · everything replays each time it scrolls back into view
     · hero photo: 1.5s fade + slow endless zoom (1 → 1.15 over 20s, back and forth)
     · native scrolling — no smooth-scroll library, no parallax, no pinning
   GSAP core + SplitText only. */
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

export default function initSite() {
  // everything set up for this page is recorded here and undone by the returned clean-up
  var cleanups = [];
  function listen(target, type, fn, opts) { target.addEventListener(type, fn, opts); cleanups.push(function () { target.removeEventListener(type, fn, opts); }); }
  function every(fn, ms) { var id = setInterval(fn, ms); cleanups.push(function () { clearInterval(id); }); return id; }
  function watchIO(fn, opts) { var io = new IntersectionObserver(fn, opts); cleanups.push(function () { io.disconnect(); }); return io; }
  function onLoad(fn) { if (document.readyState === "complete") fn(); else listen(window, "load", fn); }
  function cleanup() {
    cleanups.forEach(function (fn) { fn(); });
    gsap.globalTimeline.getChildren(true, true, true).forEach(function (t) { t.kill(); });
    document.documentElement.classList.remove("menu-open");
  }

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var hasGsap = true;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     Sliders (hotels, gallery strip, gallery feature)
     Same feel as the reference site's Swiper: 300ms slide, no loop,
     autoplay (where set) returns to the first slide after the last.
     ------------------------------------------------------------------ */
  function initSlider(root) {
    var viewport = $(".slider__viewport", root);
    var track = $(".slider__track", root);
    var items = Array.prototype.slice.call(track.children);
    var dotsEl = $("[data-dots]", root) || (root.nextElementSibling && root.nextElementSibling.matches(".dots") ? root.nextElementSibling : null);
    var prev = $("[data-prev]", root), next = $("[data-next]", root);
    var index = 0, max = 0, step = 0, timer = null;
    var delay = parseInt(root.getAttribute("data-autoplay") || "0", 10);

    function measure() {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      step = items[0].getBoundingClientRect().width + gap;
      var per = Math.max(1, Math.round((viewport.getBoundingClientRect().width + gap) / step));
      max = Math.max(0, items.length - per);
      if (dotsEl && dotsEl.children.length !== max + 1) {
        dotsEl.innerHTML = "";
        for (var i = 0; i <= max; i++) {
          var b = document.createElement("button");
          b.type = "button";
          b.setAttribute("role", "tab");
          b.setAttribute("aria-label", "Slide " + (i + 1));
          (function (n) { b.addEventListener("click", function () { go(n); restart(); }); })(i);
          dotsEl.appendChild(b);
        }
      }
      go(Math.min(index, max), true);
    }

    function go(i, instant) {
      index = i < 0 ? max : i > max ? 0 : i;
      var x = -index * step;
      if (hasGsap && !instant && !reduce) gsap.to(track, { x: x, duration: .3, ease: "power1.inOut", overwrite: true });
      else if (hasGsap) gsap.set(track, { x: x });
      else track.style.transform = "translateX(" + x + "px)";
      if (dotsEl) Array.prototype.forEach.call(dotsEl.children, function (d, n) {
        d.classList.toggle("is-active", n === index);
        d.setAttribute("aria-selected", n === index ? "true" : "false");
      });
    }

    function restart() {
      clearInterval(timer);
      if (delay && !reduce) timer = every(function () { go(index + 1); }, delay);
    }

    if (prev) prev.addEventListener("click", function () { go(Math.max(0, index - 1)); restart(); });
    if (next) next.addEventListener("click", function () { go(Math.min(max, index + 1)); restart(); });

    // swipe / drag
    var startX = null, moved = 0;
    viewport.addEventListener("pointerdown", function (e) { startX = e.clientX; moved = 0; });
    listen(window, "pointermove", function (e) { if (startX !== null) moved = e.clientX - startX; });
    listen(window, "pointerup", function () {
      if (startX === null) return;
      if (Math.abs(moved) > 50) { go(Math.max(0, Math.min(max, index + (moved < 0 ? 1 : -1)))); restart(); }
      startX = null;
    });
    viewport.addEventListener("click", function (e) { if (Math.abs(moved) > 10) { e.preventDefault(); } }, true);
    viewport.addEventListener("dragstart", function (e) { e.preventDefault(); });

    listen(window, "resize", measure);
    onLoad(measure);
    measure();
    restart();
  }
  $$("[data-slider]").forEach(initSlider);

  /* ------------------------------------------------------------------
     Reviews — vertical carousel, active review centred.
     Like the reference: no autoplay; moved with the bullets, a drag,
     or the mouse wheel (the wheel is released at the first/last review).
     ------------------------------------------------------------------ */
  (function () {
    var root = $("[data-reviews]");
    if (!root) return;
    var list = $("[data-reviews-list]", root), dotsEl = $("[data-reviews-dots]", root);
    var items = $$(".review", list), index = 1;

    items.forEach(function (_, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", "Review " + (i + 1));
      b.addEventListener("click", function () { go(i); });
      dotsEl.appendChild(b);
    });

    function go(i, instant) {
      index = Math.max(0, Math.min(items.length - 1, i));
      var it = items[index];
      var rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      var y = root.clientHeight / 2 - (it.offsetTop + it.offsetHeight / 2) - 3.6 * rem;
      if (hasGsap && !instant && !reduce) gsap.to(list, { y: y, duration: .3, ease: "power1.inOut", overwrite: true });
      else if (hasGsap) gsap.set(list, { y: y });
      else list.style.transform = "translateY(" + y + "px)";
      items.forEach(function (el, n) { el.classList.toggle("is-active", n === index); });
      Array.prototype.forEach.call(dotsEl.children, function (d, n) { d.classList.toggle("is-active", n === index); });
    }

    var locked = false;
    root.addEventListener("wheel", function (e) {
      var dir = e.deltaY > 0 ? 1 : -1;
      if ((dir > 0 && index === items.length - 1) || (dir < 0 && index === 0)) return; // let the page scroll
      e.preventDefault();
      if (locked) return;
      locked = true;
      go(index + dir);
      setTimeout(function () { locked = false; }, 450);
    }, { passive: false });

    var startY = null;
    root.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse") startY = e.clientY; });
    listen(window, "pointerup", function (e) {
      if (startY === null) return;
      var d = e.clientY - startY;
      if (Math.abs(d) > 40) go(index + (d < 0 ? 1 : -1));
      startY = null;
    });

    listen(window, "resize", function () { go(index, true); });
    onLoad(function () { go(index, true); });
    go(1, true);
  })();

  /* ------------------------------------------------------------------
     Gallery page: category + property filters, "Load More", lightbox
     ------------------------------------------------------------------ */
  (function () {
    var bar = $("[data-filters]"), wrap = $("[data-tiles]");
    if (!bar || !wrap) return;
    var chips = $$(".chip", bar), tiles = $$(".gtile", wrap);
    var propSel = $("[data-prop-filter]"), propLink = $("[data-prop-link]");
    var empty = $("[data-gallery-empty]"), resetBtn = $("[data-gallery-reset]"), moreBtn = $("[data-gallery-more]");
    var pageSize = parseInt(wrap.getAttribute("data-page") || "12", 10);
    var cat = "all", prop = "all", limit = pageSize;

    function apply(animate) {
      var matches = tiles.filter(function (t) {
        return (cat === "all" || t.getAttribute("data-cat") === cat) && (prop === "all" || t.getAttribute("data-prop") === prop);
      });
      var shown = [];
      tiles.forEach(function (t) {
        var on = matches.indexOf(t) > -1 && matches.indexOf(t) < limit;
        if (on && t.hidden) shown.push(t);
        t.hidden = !on;
      });
      var filtered = cat !== "all" || prop !== "all";
      wrap.classList.toggle("is-filtered", filtered);
      empty.hidden = matches.length > 0;
      resetBtn.hidden = !filtered;
      moreBtn.hidden = matches.length <= limit;
      if (propLink) {
        propLink.hidden = prop === "all";
        propLink.setAttribute("href", "hotels" + (prop === "all" ? "" : "#" + prop));
      }
      if (animate && hasGsap && !reduce && shown.length) gsap.fromTo(shown, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .6, ease: "power1.out", stagger: .04, overwrite: true, clearProps: "transform,opacity" });
    }
    function setCat(next) {
      cat = next;
      chips.forEach(function (c) { var on = c.getAttribute("data-filter") === cat; c.classList.toggle("is-active", on); c.setAttribute("aria-pressed", on ? "true" : "false"); });
    }
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        setCat(chip.getAttribute("data-filter"));
        limit = pageSize;
        tiles.forEach(function (t) { t.hidden = true; });
        apply(true);
      });
    });
    if (propSel) propSel.addEventListener("change", function () {
      prop = propSel.value;
      limit = pageSize;
      tiles.forEach(function (t) { t.hidden = true; });
      apply(true);
    });
    resetBtn.addEventListener("click", function () {
      setCat("all");
      prop = "all";
      if (propSel) propSel.value = "all";
      limit = pageSize;
      tiles.forEach(function (t) { t.hidden = true; });
      apply(true);
    });
    moreBtn.addEventListener("click", function () { limit += pageSize; apply(true); });
    setCat("all");
    apply(false);

    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Photo");
    var big = document.createElement("img");
    big.alt = "";
    box.appendChild(big);
    document.body.appendChild(box); cleanups.push(function () { if (box.parentNode) box.parentNode.removeChild(box); });
    function close() { box.classList.remove("is-open"); }
    tiles.forEach(function (t) {
      t.addEventListener("click", function () {
        var img = $("img", t);
        big.src = img.currentSrc || img.src;
        big.alt = img.alt;
        box.classList.add("is-open");
      });
    });
    box.addEventListener("click", close);
    listen(document, "keydown", function (e) { if (e.key === "Escape") close(); });
  })();

  /* ------------------------------------------------------------------
     News: the home grid, the news page and the article page are filled
     from the stories published in the admin panel (GET /api/posts).
     Without the server (plain files, previews) the starter stories in
     assets/data/posts.json are shown instead.
     ------------------------------------------------------------------ */
  (function () {
    var home = $("[data-news-home]"), page = $("[data-news-page]"), article = $("[data-article]"), related = $("[data-news-related]");
    if (!home && !page && !article) return;

    var HOTEL_URLS = { plaza: "http://148.66.156.206:3001/", aparthotel: "http://148.66.156.206:3002/", halfmoon: "http://148.66.156.206:3003/",
      nasiriah: "http://148.66.156.206:3004/", andalusia: "http://148.66.156.206:3006/", east: "http://148.66.156.206:3007/" };
    var HOTEL_NAMES = { plaza: "MENA Plaza Albarsha Dubai", aparthotel: "MENA Aparthotel Dubai", halfmoon: "MENA Halfmoon Bay", andalusia: "MENA Andalusia", nasiriah: "MENA Hotel Nasiriah", east: "MENA East Suites" };
    var ARROW = '<svg viewBox="0 0 34 24" aria-hidden="true"><path d="M9 20.25L25.25 4M25.25 16.5V4H12.75"/></svg>';
    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    function link(p) { return "article#" + encodeURIComponent(p.slug); }
    function fmt(iso) { return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }
    function button(label, href, kind) {
      var a = el("a", "btn btn--" + kind);
      a.href = href;
      a.appendChild(el("span", "btn__label", label));
      var icon = el("span", "btn__icon"); icon.innerHTML = ARROW; a.appendChild(icon);
      return a;
    }
    function card(p, featured) {
      var art = el("article", "post" + (featured ? " post--featured" : ""));
      var media = el("a", "post__media"); media.href = link(p); media.tabIndex = -1; media.setAttribute("aria-hidden", "true");
      var img = el("img"); img.src = p.image; img.alt = ""; img.loading = "lazy"; media.appendChild(img);
      var text = el("div", "post__text");
      var meta = el("p", "post__meta"); meta.appendChild(el("span", "eyebrow", p.category)); meta.appendChild(el("time", "", fmt(p.date)));
      var h = el("h3", "post__title"); var a = el("a", "", p.title); a.href = link(p); h.appendChild(a);
      text.appendChild(meta); text.appendChild(h); text.appendChild(el("p", "body", p.excerpt)); text.appendChild(button("Read More", link(p), "ghost"));
      art.appendChild(media); art.appendChild(text);
      return art;
    }
    function reveal(nodes) { if (hasGsap && !reduce && nodes.length) gsap.fromTo(nodes, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .8, ease: "power1.out", stagger: .08, clearProps: "transform,opacity" }); }

    function load() {
      return fetch("/api/posts").then(function (r) { if (!r.ok) throw new Error("no api"); return r.json(); })
        .catch(function () { return fetch("assets/data/posts.json").then(function (r) { return r.json(); }); })
        .catch(function () { return []; });
    }

    /* home: the six latest stories in the three-column offers grid */
    function renderHome(posts) {
      var sizes = ["s", "l", "m", "s", "l", "m"], ratios = ["1176/640", "1176/1324", "920/854", "1000/544", "1176/1324", "1176/1092"], cols = [el("div", "news__col"), el("div", "news__col"), el("div", "news__col")];
      posts.slice(0, 6).forEach(function (p, i) {
        var art = el("article", "news-card");
        var media = el("div", "news-card__media news-card__media--" + sizes[i]);
        media.style.aspectRatio = ratios[i];
        var img = el("img"); img.src = p.image; img.alt = p.alt || ""; img.loading = "lazy"; media.appendChild(img);
        var text = el("div", "news-card__text"); text.appendChild(el("h3", "news-card__title", p.title));
        var btn = button("Read More", link(p), "ghost");
        if (i === 2) { art.appendChild(text); art.appendChild(btn); art.appendChild(media); }
        else { art.appendChild(media); art.appendChild(text); art.appendChild(btn); }
        cols[i < 2 ? 0 : i < 4 ? 1 : 2].appendChild(art);
      });
      home.textContent = "";
      cols.forEach(function (c) { if (c.children.length) home.appendChild(c); });
      reveal($$(".news-card", home));
    }

    /* news page: featured story on top, the rest in a grid */
    function renderPage(posts) {
      var feat = $("[data-news-featured]", page), list = $("[data-news-list]", page), empty = $("[data-news-empty]", page);
      feat.textContent = ""; list.textContent = "";
      empty.hidden = posts.length > 0;
      if (!posts.length) return;
      var top = posts.filter(function (p) { return p.featured; })[0] || posts[0];
      feat.appendChild(card(top, true));
      posts.forEach(function (p) { if (p !== top) list.appendChild(card(p)); });
      reveal($$(".post", page));
    }

    /* article page: the story named after # in the address */
    function renderArticle(posts) {
      var slug = decodeURIComponent(location.hash.replace(/^#/, ""));
      var i = -1;
      posts.forEach(function (p, n) { if (p.slug === slug) i = n; });
      var missing = $("[data-article-missing]"), wrap = $("[data-news-related-wrap]");
      article.hidden = i < 0;
      missing.hidden = i >= 0;
      if (i < 0) { $("[data-article-title]").textContent = "News"; $("[data-article-meta]").textContent = ""; }
      var others = posts.filter(function (_, n) { return n !== i; }).slice(0, 3);
      related.textContent = "";
      others.forEach(function (p) { related.appendChild(card(p)); });
      if (wrap) wrap.hidden = !others.length;
      if (i < 0) return;

      var p = posts[i];
      document.title = p.title + " | MENA Hotels & Resorts";
      $("[data-article-title]").textContent = p.title;
      $("[data-article-meta]").textContent = p.category + " · " + fmt(p.date);
      $("[data-article-crumb]").textContent = p.title;
      var hero = $("[data-article-hero]"); hero.src = p.image; hero.alt = p.alt || "";

      var body = $("[data-article-body]");
      body.textContent = "";
      if (p.excerpt) body.appendChild(el("p", "article__lead", p.excerpt));
      var blocks = String(p.body || "").split(/\n\s*\n/).map(function (t) { return t.trim(); }).filter(Boolean);
      blocks.forEach(function (t, n) {
        if (t.charAt(0) === ">") body.appendChild(el("blockquote", "article__quote", t.replace(/^>\s*/, "")));
        else body.appendChild(el("p", "", t));
        if (n === 0) { // the photo sits after the first paragraph
          var fig = el("figure", "article__media"), img = el("img"); img.src = p.image; img.alt = p.alt || ""; fig.appendChild(img); body.appendChild(fig);
        }
      });

      var hotel = $("[data-article-hotel]");
      hotel.hidden = !HOTEL_NAMES[p.hotel];
      if (HOTEL_NAMES[p.hotel]) {
        $("[data-article-hotel-name]").textContent = HOTEL_NAMES[p.hotel];
        var hl = $("[data-article-hotel-link]"); hl.href = HOTEL_URLS[p.hotel] || "hotels"; hl.target = "_blank"; hl.rel = "noopener";
      }

      var nav = $("[data-article-nav]");
      nav.textContent = "";
      [[posts[i - 1], "Previous", ""], [posts[i + 1], "Next", " article__navlink--next"]].forEach(function (x) {
        if (!x[0]) { nav.appendChild(el("span")); return; }
        var a = el("a", "article__navlink" + x[2]); a.href = link(x[0]);
        a.appendChild(el("span", "eyebrow", x[1])); a.appendChild(el("span", "", x[0].title));
        nav.appendChild(a);
      });
      window.scrollTo(0, 0);
    }

    load().then(function (posts) {
      if (home) renderHome(posts);
      if (page) renderPage(posts);
      if (article) {
        renderArticle(posts);
        listen(window, "hashchange", function () { renderArticle(posts); });
      }
    });
  })();

  /* ------------------------------------------------------------------
     Our Hotels: country filter
     ------------------------------------------------------------------ */
  (function () {
    var buttons = $$("[data-country-filter]"), groups = $$("[data-country]");
    if (!groups.length) return;
    var empty = $("[data-hotels-empty]");
    function set(key) {
      var any = false;
      groups.forEach(function (g) { var on = key === "all" || g.getAttribute("data-country") === key; g.hidden = !on; if (on) any = true; });
      buttons.forEach(function (b) { if (b.classList.contains("chip")) { var on = b.getAttribute("data-country-filter") === key; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on ? "true" : "false"); } });
      if (empty) empty.hidden = any;
    }
    buttons.forEach(function (b) { b.addEventListener("click", function () { set(b.getAttribute("data-country-filter")); }); });
    set("all");
  })();

  /* ------------------------------------------------------------------
     Forms (contact, project enquiry)
     Validated here with the wording from the content document, then sent
     to the server (POST /api/enquiries), where they appear in the admin panel.
     ------------------------------------------------------------------ */
  var MESSAGES = { required: "Please complete this field.", email: "Please enter a valid email address.", hotel: "Please select a hotel.", sending: "Sending your enquiry…" };
  $$("[data-form]").forEach(function (form) {
    var status = $("[data-form-status]", form), button = $('button[type="submit"]', form);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, data = { form: form.getAttribute("data-form") };
      $$("input, textarea, select", form).forEach(function (input) { if (input.name) data[input.name] = input.value; });
      $$(".field", form).forEach(function (f) {
        var input = $("input, textarea, select", f), err = $(".field__error", f), msg = "";
        if (input.required && !input.value.trim()) msg = MESSAGES.required;
        else if (input.type === "email" && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) msg = MESSAGES.email;
        f.classList.toggle("is-invalid", !!msg);
        if (err) err.textContent = msg;
        if (msg) ok = false;
      });
      status.classList.remove("is-error");
      if (!ok) { status.textContent = ""; var first = $(".is-invalid input, .is-invalid textarea, .is-invalid select", form); if (first) first.focus(); return; }
      status.textContent = MESSAGES.sending;
      button.disabled = true;
      fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error("failed"); })
        .then(function () { status.textContent = form.getAttribute("data-success"); form.reset(); })
        .catch(function () { status.classList.add("is-error"); status.textContent = form.getAttribute("data-error"); })
        .then(function () { button.disabled = false; });
    });
  });

  /* ------------------------------------------------------------------
     Booking selector: pick a hotel, then go to its booking page.
     BOOKING_LINKS is empty until the hotels' booking URLs are supplied.
     ------------------------------------------------------------------ */
  var BOOKING_LINKS = { plaza: "", aparthotel: "", halfmoon: "", andalusia: "", nasiriah: "", east: "" };
  $$("[data-booking]").forEach(function (form) {
    var select = $("select", form), status = $("[data-booking-status]", form);
    select.addEventListener("change", function () { status.textContent = ""; });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!select.value) { status.textContent = status.getAttribute("data-select"); select.focus(); return; }
      var url = BOOKING_LINKS[select.value];
      if (url) window.location.href = url;
      else status.textContent = status.getAttribute("data-error");
    });
  });

  /* ------------------------------------------------------------------
     Header: slides away when scrolling down (past 100px), returns as
     soon as you scroll up. Hotels mega menu: opens on hover, closes
     600ms after the pointer leaves. Mobile menu with accordion.
     ------------------------------------------------------------------ */
  var header = $("[data-header]"), burger = $("[data-burger]"), menu = $("[data-mobile-menu]");
  var mega = $(".nav__item--mega"), megaTimer = null;
  var root = document.documentElement;
  var lastY = window.scrollY;

  function setMega(open) {
    if (!mega) return;
    clearTimeout(megaTimer);
    mega.classList.toggle("is-open", open);
  }
  if (mega) {
    mega.addEventListener("mouseenter", function () { setMega(true); });
    mega.addEventListener("mouseleave", function () { clearTimeout(megaTimer); megaTimer = setTimeout(function () { setMega(false); }, 600); });
    mega.addEventListener("focusin", function () { setMega(true); });
    mega.addEventListener("focusout", function (e) { if (!mega.contains(e.relatedTarget)) setMega(false); });
  }

  listen(window, "scroll", function () {
    var y = window.scrollY;
    if (root.classList.contains("menu-open")) { lastY = y; return; }
    if (y < 10 || y < lastY) header.classList.remove("is-hidden");
    else if (y > lastY && y > 100) { header.classList.add("is-hidden"); setMega(false); }
    header.classList.toggle("is-scrolled", y > 40);
    lastY = y;
  }, { passive: true });

  function setMenu(open) {
    root.classList.toggle("menu-open", open);
    header.classList.remove("is-hidden");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) {
      menu.scrollTop = 0;
      if (hasGsap && !reduce) gsap.fromTo(menu.children, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .3, ease: "power1.out", stagger: .05, clearProps: "transform,opacity" });
    }
  }
  var subToggle = $("[data-sub-toggle]", menu), sub = $("[data-sub]", menu);
  if (subToggle) subToggle.addEventListener("click", function () {
    var open = subToggle.getAttribute("aria-expanded") !== "true";
    subToggle.setAttribute("aria-expanded", open ? "true" : "false");
    sub.classList.toggle("is-open", open);
  });
  burger.addEventListener("click", function () { setMenu(!root.classList.contains("menu-open")); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  listen(document, "keydown", function (e) { if (e.key === "Escape") { setMenu(false); setMega(false); } });

  // in-page anchors
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) { e.preventDefault(); return; }
      var target = $(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* ------------------------------------------------------------------
     Counters: count up once, linearly, when 30% visible
     ------------------------------------------------------------------ */
  $$("[data-count]").forEach(function (el) {
    var end = parseFloat(el.getAttribute("data-count")), suffix = el.getAttribute("data-suffix") || "";
    if (reduce || !("IntersectionObserver" in window)) return;
    var done = false;
    el.textContent = "0" + suffix;
    watchIO(function (entries, io) {
      entries.forEach(function (en) {
        if (!en.isIntersecting || done) return;
        done = true;
        io.disconnect();
        var dur = end > 50 ? 1000 : 500, t0 = performance.now();
        (function tick(now) {
          var k = Math.min(1, (now - t0) / dur);
          el.textContent = Math.round(end * k) + suffix;
          if (k < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: .3 }).observe(el);
  });

  /* ---------- page loader: first page of a visit; the page intro starts as it lifts ---------- */
  var intro = null, introDue = false;
  function runIntro() { introDue = true; if (intro) intro(); }
  var loader = $("[data-loader]"), root = document.documentElement;
  if (loader && root.classList.contains("loading")) {
    var shownAt = Date.now(), lifted = false;
    var lift = function () {
      if (lifted) return;
      lifted = true;
      setTimeout(function () {
        loader.classList.add("is-done");
        root.classList.add("lifted");
        try { sessionStorage.setItem("menaSeen", "1"); } catch (e) {}
        runIntro();
        setTimeout(function () { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 900);
      }, Math.max(0, (reduce ? 400 : 1900) - (Date.now() - shownAt)));
    };
    if (document.readyState === "complete") lift(); else listen(window, "load", lift);
    setTimeout(lift, 5000);
  } else runIntro();

  if (!hasGsap || reduce || !("IntersectionObserver" in window)) return cleanup; // static layout, no motion

  /* ------------------------------------------------------------------
     Scroll animations
     ------------------------------------------------------------------ */
  gsap.registerPlugin(SplitText);

  // run `enter` every time the element comes into view, `leave` when it is fully out again
  function watch(el, enter, leave, opts) {
    var inside = false;
    watchIO(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !inside) { inside = true; enter(); }
        else if (!en.isIntersecting && inside) { inside = false; if (leave) leave(); }
      });
    }, opts || { threshold: 0 }).observe(el);
  }

  function start() {
    /* ---------- hero ---------- */
    var bg = $("[data-hero-bg]");
    if (bg) {
      gsap.fromTo(bg, { opacity: 0 }, { opacity: parseFloat(getComputedStyle(bg).opacity) || 1, duration: 1.5, ease: "power1.out" });
      gsap.fromTo($("img", bg), { scale: 1 }, { scale: 1.15, duration: 20, ease: "none", repeat: -1, yoyo: true });
    }
    var eyebrow = $("[data-hero-eyebrow]");
    if (eyebrow) {
      var words = SplitText.create(eyebrow, { type: "words" }).words;
      gsap.set(words, { opacity: 0, y: 15 });
      watch(eyebrow, function () { gsap.fromTo(words, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: .5, ease: "power1.out", stagger: .1, delay: .2, overwrite: true }); });
    }
    var cta = $("[data-hero-cta]");
    if (cta) {
      gsap.set(cta, { opacity: 0, y: 30 });
      watch(cta, function () { gsap.fromTo(cta, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power1.out", delay: .8, overwrite: true }); });
    }

    /* ---------- headings: characters rise 100px, 0.05s apart ---------- */
    $$("[data-hero-title], [data-split]").forEach(function (el) {
      var split = SplitText.create(el.hasAttribute("data-hero-title") ? el.children : el, { type: "words,chars", wordsClass: "word" });
      gsap.set(split.chars, { y: 100, opacity: 0 });
      watch(el, function () {
        gsap.fromTo(split.chars, { y: 100, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: 1.2, ease: "power4.out", overwrite: true });
      }, null, { threshold: .1, rootMargin: "0px 0px -50px 0px" });
    });

    /* ---------- text under a heading: fades up 30px, just after the heading starts ---------- */
    $$("[data-lines]").forEach(function (el) {
      gsap.set(el, { opacity: 0, y: 30 });
      watch(el, function () { gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power1.out", delay: .5, overwrite: true }); },
        function () { gsap.set(el, { opacity: 0, y: 30 }); });
    });

    /* ---------- blocks and cards: fade up 30px, 1s ease-out; replays on re-entry ---------- */
    var blocks = "[data-video], .intro__media, .intro__card, .split__media, .split__text .actions, .hcard, .tcard, .cta__inner, .timeline__item, .vm, .highlight, .form-card, .hero__selector, .chips, .apart__row .feature, .facility, .news-card, .footer__brand, [data-map], [data-reviews], .post, .article__media, .article__quote, .article__hotel, .article__navlink";
    $$(blocks).forEach(function (el) {
      if (el.offsetParent === null) return; // hidden at this screen size
      var sibs = el.matches(".feature") ? $$(".feature", el.parentNode) : null;
      var delay = sibs ? .3 + sibs.indexOf(el) * .2 : 0;
      gsap.set(el, { opacity: 0, y: 30 });
      watch(el, function () { gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power1.out", delay: delay, overwrite: true, clearProps: "transform" }); },
        function () { gsap.set(el, { opacity: 0, y: 30 }); });
    });
  }

  // split text only once the real fonts are in, so the characters are measured correctly
  var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  var started = false;
  function once() { if (!started) { started = true; start(); } }
  function begin() { fontsReady.then(once); setTimeout(once, 2500); }
  intro = begin;
  if (introDue) begin();
  return cleanup;
}
