(function () {
  "use strict";
  var header = document.querySelector(".header-inner");
  if (!header) return;

  var index = null, loading = null, lastFocus = null;

  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function lev1(a, b) { // true se distanza di modifica <= 1
    if (a === b) return true;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, diff = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++diff > 1) return false;
      if (la > lb) i++; else if (lb > la) j++; else { i++; j++; }
    }
    return diff + (la - i) + (lb - j) <= 1;
  }
  function prep(e) {
    e._t = norm(e.t); e._h = norm(e.h); e._d = norm(e.d); e._x = norm(e.x); e._k = norm(e.k);
    e._w = (e._t + " " + e._h).split(" ").filter(function (w) { return w.length >= 4; });
  }
  function tokenScore(e, tok) {
    var sc = 0;
    if (e._t.indexOf(tok) > -1) sc += 6;
    if (e._h.indexOf(tok) > -1) sc += 3;
    if (e._d.indexOf(tok) > -1) sc += 3;
    if (e._k.indexOf(tok) > -1) sc += 2;
    if (e._x.indexOf(tok) > -1) sc += 1;
    if (!sc && tok.length >= 5) {
      for (var i = 0; i < e._w.length; i++) {
        var w = e._w[i];
        if (lev1(tok, w) || lev1(tok, w.slice(0, tok.length))) { sc = 2; break; }
      }
    }
    return sc;
  }
  function search(q) {
    var toks = norm(q).split(" ").filter(Boolean);
    if (!toks.length || !index) return [];
    var out = [];
    index.forEach(function (e) {
      var total = 0;
      for (var i = 0; i < toks.length; i++) {
        var s = tokenScore(e, toks[i]);
        if (!s) return;
        total += s;
      }
      out.push({ e: e, s: total + (e.k === "Sezione" ? -1 : 0) });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    return out.slice(0, 8).map(function (r) { return r.e; });
  }
  function load() {
    if (index) return Promise.resolve();
    if (!loading) {
      loading = fetch("/assets/ricerca-indice.json").then(function (r) { return r.json(); })
        .then(function (d) { d.forEach(prep); index = d; })
        .catch(function () { loading = null; });
    }
    return loading;
  }

  // --- interfaccia
  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "search-btn";
  btn.setAttribute("aria-label", "Cerca nel sito"); btn.setAttribute("aria-haspopup", "dialog");
  btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>';
  header.appendChild(btn);

  var ov = document.createElement("div");
  ov.className = "search-ov"; ov.hidden = true;
  ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Cerca nel sito");
  ov.innerHTML =
    '<div class="search-box">' +
    '<form class="search-form" role="search" onsubmit="return false">' +
    '<input type="search" class="search-in" placeholder="Cerca: VPN, fatture, corsi, password…" autocomplete="off" aria-label="Cerca nel sito">' +
    '<button type="button" class="search-x" aria-label="Chiudi">Chiudi</button></form>' +
    '<p class="search-hint small muted" aria-live="polite"></p>' +
    '<ul class="search-res"></ul></div>';
  document.body.appendChild(ov);
  var input = ov.querySelector(".search-in"), res = ov.querySelector(".search-res"),
      hint = ov.querySelector(".search-hint");

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function render() {
    var q = input.value;
    if (!norm(q)) { res.innerHTML = ""; hint.textContent = "Scrivi almeno una parola: cerchiamo in titoli, descrizioni e sottotitoli."; return; }
    var r = search(q);
    hint.textContent = r.length ? r.length + (r.length === 1 ? " risultato" : " risultati") : "Nessun risultato. Prova con una parola più breve, o sfoglia le sezioni dal menu.";
    res.innerHTML = r.map(function (e) {
      return '<li><a href="' + e.u + '"><span class="search-k">' + esc(e.k) + '</span><strong>' + esc(e.t) + '</strong><span class="search-d">' + esc(e.d) + '</span></a></li>';
    }).join("");
  }
  function open() {
    lastFocus = document.activeElement;
    ov.hidden = false; document.body.classList.add("search-open");
    btn.setAttribute("aria-expanded", "true");
    hint.textContent = "Caricamento…";
    load().then(render);
    input.focus();
  }
  function close() {
    ov.hidden = true; document.body.classList.remove("search-open");
    btn.setAttribute("aria-expanded", "false");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  btn.addEventListener("click", open);
  ov.querySelector(".search-x").addEventListener("click", close);
  ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
  input.addEventListener("input", render);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !ov.hidden) { close(); return; }
    if (e.key === "/" && ov.hidden && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "")) {
      e.preventDefault(); open();
    }
    if (e.key === "Tab" && !ov.hidden) { // trappola del focus
      var f = ov.querySelectorAll("input,button,a[href]");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
