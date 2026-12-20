/* Demo Center: plays YouTube videos in an overlay on the page.
   Nothing loads from YouTube until someone presses play (privacy-enhanced youtube-nocookie.com).
   Links work without this script: each card links to the video on YouTube. */
(function () {
  "use strict";
  var dataEl = document.getElementById("dc-data");
  var dlg = document.getElementById("dc-player");
  if (!dataEl || !dlg) return;

  var items = [];
  try { items = JSON.parse(dataEl.textContent); } catch (e) { return; }
  var bySlug = {};
  items.forEach(function (it) { bySlug[it.slug] = it; });

  var $ = function (id) { return document.getElementById(id); };
  var frameBox = $("dc-frame"), elT = $("dc-t"), elS = $("dc-s"), elMod = $("dc-mod"), elDur = $("dc-dur"), elPos = $("dc-pos");
  var elChs = $("dc-chs"), elChl = $("dc-chl"), elNext = $("dc-next"), elNl = $("dc-nl");
  var btnPrev = dlg.querySelector('[data-act="prev"]'), btnNext = dlg.querySelector('[data-act="next"]');
  var copyBtn = dlg.querySelector('[data-act="copy"]');

  var queue = [], idx = 0, playAll = false, opener = null, iframe = null, ready = false, current = null, lastT = 0;
  var YT_ORIGIN = "https://www.youtube-nocookie.com";

  // Page order: groups in the order shown, so "next" follows what people see
  function pageOrder() {
    var seen = {}, out = [];
    document.querySelectorAll(".dc-card[data-demo]").forEach(function (a) {
      var s = a.getAttribute("data-demo");
      if (!seen[s] && bySlug[s]) { seen[s] = 1; out.push(s); }
    });
    return out.length ? out : items.map(function (i) { return i.slug; });
  }
  function groupOrder(m) { return pageOrder().filter(function (s) { return bySlug[s].m === m; }); }

  // ClinMaker as the wordmark, everything else as plain text
  function setText(el, text) {
    el.textContent = "";
    String(text || "").split("ClinMaker").forEach(function (part, i) {
      if (i) {
        var w = document.createElement("span"); w.className = "cm-wm"; w.textContent = "Clin";
        var m = document.createElement("span"); m.textContent = "Maker"; w.appendChild(m); el.appendChild(w);
      }
      el.appendChild(document.createTextNode(part));
    });
  }

  function post(func, args) {
    if (!iframe || !iframe.contentWindow) return;
    iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: func, args: args || [] }), YT_ORIGIN);
  }

  function load(it, start) {
    ready = false; lastT = start || 0;
    frameBox.textContent = "";
    iframe = document.createElement("iframe");
    var q = "autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=" + encodeURIComponent(location.origin) + (start ? "&start=" + Math.floor(start) : "");
    iframe.src = YT_ORIGIN + "/embed/" + encodeURIComponent(it.id) + "?" + q;
    iframe.title = it.title;
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.addEventListener("load", function () {
      // Ask the player to report its time and state back to this page
      try { iframe.contentWindow.postMessage(JSON.stringify({ event: "listening", id: "dc" }), YT_ORIGIN); } catch (e) {}
    });
    frameBox.appendChild(iframe);
  }

  function render(it) {
    current = it;
    setText(elT, it.title);
    setText(elS, it.summary);
    elMod.textContent = it.module; elMod.setAttribute("data-m", it.m);
    elDur.textContent = it.duration;
    elPos.textContent = (playAll ? "Playing all · " : "") + (idx + 1) + " of " + queue.length;
    btnPrev.disabled = idx <= 0;
    btnNext.disabled = idx >= queue.length - 1;

    // Chapters
    elChl.textContent = "";
    (it.chapters || []).forEach(function (c) {
      var li = document.createElement("li"), b = document.createElement("button");
      b.type = "button"; b.setAttribute("data-t", c.t);
      var tm = document.createElement("span"); tm.className = "dc-ct"; tm.textContent = c.time;
      var lb = document.createElement("span"); setText(lb, c.label);
      b.appendChild(tm); b.appendChild(lb);
      b.addEventListener("click", function () { seek(c.t); });
      li.appendChild(b); elChl.appendChild(li);
    });
    elChs.hidden = !(it.chapters && it.chapters.length);

    // Up next: the rest of the queue, at most three
    elNl.textContent = "";
    queue.slice(idx + 1, idx + 4).forEach(function (s, k) {
      var n = bySlug[s], li = document.createElement("li"), b = document.createElement("button");
      b.type = "button";
      var im = document.createElement("img"); im.src = n.poster; im.alt = ""; im.loading = "lazy";
      var tx = document.createElement("span"); tx.className = "dc-nt";
      var h = document.createElement("b"); setText(h, n.title);
      var d = document.createElement("span"); d.textContent = n.module + " · " + n.duration;
      tx.appendChild(h); tx.appendChild(d); b.appendChild(im); b.appendChild(tx);
      b.addEventListener("click", function () { go(idx + 1 + k); });
      li.appendChild(b); elNl.appendChild(li);
    });
    elNext.hidden = !elNl.children.length;
    if (copyBtn) copyBtn.querySelector("span").textContent = "Copy link";
  }

  function seek(t) {
    if (ready) { post("seekTo", [t, true]); post("playVideo"); }
    else if (current) load(current, t);
    markChapter(t);
  }

  function markChapter(t) {
    var btns = elChl.querySelectorAll("button"), on = -1;
    btns.forEach(function (b, i) { if (t + 0.5 >= +b.getAttribute("data-t")) on = i; });
    btns.forEach(function (b, i) { b.classList.toggle("on", i === on); if (i === on) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
  }

  function setHash(slug) {
    var url = location.pathname + location.search + (slug ? "#watch=" + slug : "");
    try { history.replaceState(null, "", url); } catch (e) {}
  }

  function go(i) {
    if (i < 0 || i >= queue.length) return;
    idx = i;
    var it = bySlug[queue[idx]];
    render(it); load(it, 0); setHash(it.slug);
    if (window.plausible) window.plausible("Demo video", { props: { video: it.slug } });
  }

  function open(slug, q, all) {
    if (!bySlug[slug]) return;
    queue = q && q.length ? q : pageOrder();
    if (queue.indexOf(slug) < 0) queue = [slug].concat(queue);
    playAll = !!all;
    opener = document.activeElement;
    document.documentElement.classList.add("dc-lock");
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
    go(queue.indexOf(slug));
    var x = dlg.querySelector('[data-act="close"]'); if (x) x.focus({ preventScroll: true });
  }

  function close() {
    frameBox.textContent = ""; iframe = null; ready = false; current = null;
    if (dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
    document.documentElement.classList.remove("dc-lock");
    setHash("");
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }

  // Messages from the YouTube player: time, state, end of video
  window.addEventListener("message", function (e) {
    if (!iframe || e.source !== iframe.contentWindow) return;
    var d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (err) { return; }
    if (!d || !d.event) return;
    if (d.event === "onReady" || d.event === "initialDelivery") ready = true;
    var info = d.info || {};
    if (d.event === "infoDelivery" || d.event === "initialDelivery") {
      ready = true;
      if (typeof info.currentTime === "number") { lastT = info.currentTime; markChapter(lastT); }
      if (info.playerState === 0 && playAll && idx < queue.length - 1) go(idx + 1);
    }
    if (d.event === "onStateChange" && d.info === 0 && playAll && idx < queue.length - 1) go(idx + 1);
  });

  // Cards, the featured video and "Play all"
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-demo]");
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      var s = a.getAttribute("data-demo"), card = a.classList.contains("dc-card");
      open(s, card ? groupOrder(bySlug[s].m) : pageOrder(), false);
      return;
    }
    var p = e.target.closest && e.target.closest("[data-playall]");
    if (p) { var g = groupOrder(p.getAttribute("data-playall")); if (g.length) open(g[0], g, true); }
  });

  dlg.addEventListener("click", function (e) {
    if (e.target === dlg) { close(); return; }
    var b = e.target.closest("[data-act]"); if (!b) return;
    var act = b.getAttribute("data-act");
    if (act === "close") close();
    else if (act === "prev") go(idx - 1);
    else if (act === "next") go(idx + 1);
    else if (act === "copy" && current) {
      var link = location.origin + location.pathname + "#watch=" + current.slug, lab = b.querySelector("span");
      var done = function () { lab.textContent = "Link copied"; };
      if (navigator.clipboard) navigator.clipboard.writeText(link).then(done, function () { prompt("Copy this link", link); });
      else prompt("Copy this link", link);
    }
  });
  dlg.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" && !btnNext.disabled) go(idx + 1);
    else if (e.key === "ArrowLeft" && !btnPrev.disabled) go(idx - 1);
  });

  // Section filter
  var chips = document.querySelectorAll(".dc-chip");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var f = c.getAttribute("data-f");
      chips.forEach(function (o) { o.setAttribute("aria-pressed", o === c ? "true" : "false"); });
      document.querySelectorAll(".dc-group").forEach(function (g) { g.hidden = f !== "all" && g.getAttribute("data-g") !== f; });
    });
  });

  // A shared link (#watch=slug) opens that video
  function fromHash() {
    var m = /^#watch=([\w-]+)/.exec(location.hash);
    if (m && bySlug[m[1]]) open(m[1], groupOrder(bySlug[m[1]].m), false);
  }
  fromHash();
  window.addEventListener("hashchange", fromHash);
})();
