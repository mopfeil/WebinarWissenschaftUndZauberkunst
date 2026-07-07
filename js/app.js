/* v0.2 ========================================================
   Staunen lernen – App-Logik
   Prototyp: Zugang per Code (Demo: jeder Code gültig,
   "VORSCHAU" schaltet alle Tage frei)
   ============================================================ */

(function () {
  var C = window.WUZ_CONTENT;
  var MODULES = window.WUZ_MODULES;
  var appEl = document.getElementById("app");
  var topRight = document.getElementById("topbarRight");

  /* ---------- Persistenz ---------- */
  var STORE_KEY = "wuz_kurs";
  function loadState() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveState() { localStorage.setItem(STORE_KEY, JSON.stringify(S)); }
  var S = loadState();
  // S: { code, start, preview, completed: [], journal: {}, mod: {} }

  function moduleCtx(day, extra) {
    var ctx = {
      day: day,
      getData: function (key) { return (S.mod || {})[day + "_" + key]; },
      setData: function (key, val) {
        S.mod = S.mod || {};
        S.mod[day + "_" + key] = val;
        saveState();
      },
      // Tagesübergreifende Daten (z. B. 2-4-6-Test: Tag 8 schreibt, Tag 9 liest)
      getGlobal: function (key) { return (S.mod || {})["g_" + key]; },
      setGlobal: function (key, val) {
        S.mod = S.mod || {};
        S.mod["g_" + key] = val;
        saveState();
      }
    };
    if (extra) for (var k in extra) ctx[k] = extra[k];
    return ctx;
  }

  /* ---------- Freischaltlogik ---------- */
  function currentDayNumber() {
    if (!S.start) return 0;
    var ms = Date.now() - new Date(S.start).getTime();
    return Math.max(1, Math.floor(ms / 86400000) + 1);
  }
  function isUnlocked(day) {
    if (S.preview) return true;
    return day <= Math.min(currentDayNumber(), 28);
  }
  function isDone(day) { return (S.completed || []).indexOf(day) !== -1; }

  /* ---------- Topbar ---------- */
  function renderTopbar() {
    if (!S.code) { topRight.innerHTML = ""; return; }
    topRight.innerHTML =
      (S.preview ? "Vorschau-Modus" : "Code: " + S.code) +
      ' · <span class="link" id="navOverview">Übersicht</span>' +
      ' · <span class="link" id="navReset">Zurücksetzen</span>';
    document.getElementById("navOverview").onclick = showOverview;
    document.getElementById("navReset").onclick = function () {
      if (confirm("Wirklich zurücksetzen? Fortschritt und Tagebuch gehen verloren (nur Prototyp).")) {
        localStorage.removeItem(STORE_KEY);
        S = {};
        showStart();
      }
    };
  }
  document.getElementById("brandHome").onclick = function () {
    S.code ? showOverview() : showStart();
  };

  /* ---------- View: Start / Code-Einlösung ---------- */
  function showStart() {
    renderTopbar();
    appEl.innerHTML =
      '<div class="start-hero">' +
      '  <div class="stars">✦ ✧ ✦</div>' +
      '  <h1>Staunen lernen</h1>' +
      '  <p class="claim">28 Tage, 28 kleine Wunder – und am Ende siehst du die Welt klarer.<br>' +
      '  Der Onlinekurs zum Buch <em>Wissenschaft &amp; Zauberkunst</em>.</p>' +
      '  <div class="code-form">' +
      '    <input id="codeInput" placeholder="DEIN-CODE" maxlength="16" autocomplete="off">' +
      '    <button class="btn gold" id="codeBtn">Kurs starten</button>' +
      '  </div>' +
      '  <div class="error-msg" id="codeError"></div>' +
      '  <p class="code-hint">Du hast einen Zugangscode gekauft oder geschenkt bekommen?<br>' +
      '  Gib ihn hier ein – oder scanne einfach deinen QR-Code.<br><br>' +
      '  <em>Prototyp-Hinweis: Jeder Code funktioniert. „VORSCHAU“ schaltet alle 28 Tage sofort frei.</em></p>' +
      '</div>';

    var input = document.getElementById("codeInput");
    var btn = document.getElementById("codeBtn");
    function redeem() {
      var code = input.value.trim().toUpperCase();
      if (code.length < 3) {
        document.getElementById("codeError").textContent = "Bitte gib einen gültigen Code ein.";
        return;
      }
      S.code = code;
      S.start = S.start || new Date().toISOString();
      S.preview = (code === "VORSCHAU" || code === "PREVIEW" || code === "DEMO");
      S.completed = S.completed || [];
      S.journal = S.journal || {};
      saveState();
      showOverview();
    }
    btn.onclick = redeem;
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") redeem(); });
    input.focus();
  }

  /* ---------- View: Übersicht ---------- */
  function showOverview() {
    renderTopbar();
    var today = Math.min(currentDayNumber(), 28);
    var doneCount = (S.completed || []).length;

    var html =
      "<h1>Dein Perlenband</h1>" +
      "<p style='color:var(--text-soft)'>" + doneCount + " von 28 Perlen gesammelt" +
      (S.preview ? " · Vorschau-Modus: alle Tage freigeschaltet" : " · heute ist dein Tag " + today) +
      "</p>" +
      "<div class='perlenband-wrap'><div class='perlenband' id='perlen'></div></div>";

    C.weeks.forEach(function (w) {
      html += "<div class='week-block'>" +
        "<div class='week-title'>Woche " + w.nr + ": " + w.title + "</div>";
      C.days.filter(function (d) { return d.week === w.nr; }).forEach(function (d) {
        var locked = !isUnlocked(d.day);
        var done = isDone(d.day);
        html += "<div class='day-row" + (locked ? " locked" : "") + (done ? " done" : "") +
          "' data-day='" + d.day + "'>" +
          "<div class='day-num'>" + (done ? "✓" : d.day) + "</div>" +
          "<div class='day-title'>" + d.title + "</div>" +
          "<div class='day-state'>" + (locked ? "🔒 ab Tag " + d.day : (done ? "abgeschlossen" : "offen")) + "</div>" +
          "</div>";
      });
      html += "</div>";
    });

    appEl.innerHTML = html;

    // Perlenband
    var band = document.getElementById("perlen");
    C.days.forEach(function (d) {
      var p = document.createElement("div");
      p.className = "perle " +
        (isDone(d.day) ? "done" : (isUnlocked(d.day) ? "unlocked" : "locked")) +
        (d.day === today && !S.preview ? " today" : "");
      p.textContent = d.day;
      p.title = "Tag " + d.day + ": " + d.title;
      if (isUnlocked(d.day)) p.onclick = function () { showDay(d.day); };
      band.appendChild(p);
    });

    // Tageszeilen
    appEl.querySelectorAll(".day-row").forEach(function (row) {
      var day = parseInt(row.dataset.day, 10);
      if (isUnlocked(day)) row.onclick = function () { showDay(day); };
    });

    window.scrollTo(0, 0);
  }

  /* ---------- View: Tag ---------- */
  function showDay(dayNr) {
    renderTopbar();
    var d = C.days.filter(function (x) { return x.day === dayNr; })[0];
    if (!d || !isUnlocked(dayNr)) { showOverview(); return; }
    var w = C.weeks[d.week - 1];

    var html =
      "<div class='day-header'>" +
      "  <span class='day-badge'>Tag " + d.day + "</span>" +
      "  <span class='week-badge'>Woche " + d.week + ": " + w.title + "</span>" +
      "</div>" +
      "<h1>" + d.title + "</h1>" +
      "<div class='hook'>" + d.hook + "</div>";

    // Erleben
    html += "<div class='box-erleben'><div class='section-label'>Erleben</div>";
    if (d.erleben.intro) html += "<p>" + d.erleben.intro + "</p>";
    if (d.erleben.type === "module") {
      html += "<div id='moduleMount'></div>";
    } else {
      if (d.erleben.placeholder) {
        html += "<div class='placeholder-note'>🔧 <strong>Modul in Arbeit</strong> – so wird es aussehen:<br>" +
          d.erleben.text + "</div>";
      } else {
        html += d.erleben.text;
      }
    }
    html += "</div>";

    if (d.videoSlot) {
      html += "<div class='video-slot'>🎬 Video-Slot: Hier kommt später dein selbstgedrehtes Video hin.<br>" +
        "Bis dahin führt dich die Anleitung oben durch die Übung.</div>";
    }

    // Verstehen + Mitnehmen (bei revealAfter erst nach dem Erleben einblenden)
    var gated = !!(d.revealAfter && d.erleben.type === "module");
    if (gated) html += "<div id='revealWrap' class='reveal-gate'>" +
      "<div class='reveal-hint'>✦ Erst erleben – die Erklärung erscheint, wenn du durch bist.</div>";
    html += "<div class='box-verstehen'><div class='section-label'>Verstehen</div>" + d.verstehen + "</div>";
    html += "<div class='box-mitnehmen'><div class='section-label'>✦ Zauberspruch des Tages</div>" + d.mitnehmen + "</div>";
    if (gated) html += "</div>";

    // Tagebuch
    var journalVal = (S.journal || {})[d.day] || "";
    html += "<div class='box-tagebuch'><div class='section-label'>Staun-Tagebuch</div>" +
      "<p style='margin:4px 0'>" + d.journal + "</p>" +
      "<textarea id='journalInput' placeholder='Deine Gedanken – nur für dich …'>" + escapeHtml(journalVal) + "</textarea>" +
      "</div>";

    // Vorbereitung auf morgen (Material-Teaser)
    if (d.morgen) {
      html += "<div class='box-morgen'><div class='section-label'>🎒 Für morgen brauchst du</div>" +
        d.morgen + "</div>";
    }

    // Abschluss & Navigation
    html += "<div class='complete-bar'>" +
      (isDone(d.day)
        ? "<div class='done-note'>✓ Tag abgeschlossen – die Perle ist dein.</div>"
        : "<button class='btn gold' id='completeBtn'>Tag abschließen ✦</button>") +
      "</div>";

    html += "<div class='day-nav'>" +
      (dayNr > 1 && isUnlocked(dayNr - 1)
        ? "<button class='btn ghost' id='prevBtn'>← Tag " + (dayNr - 1) + "</button>" : "<span></span>") +
      "<button class='btn ghost' id='overviewBtn'>Übersicht</button>" +
      (dayNr < 28 && isUnlocked(dayNr + 1)
        ? "<button class='btn ghost' id='nextBtn'>Tag " + (dayNr + 1) + " →</button>" : "<span></span>") +
      "</div>";

    appEl.innerHTML = html;

    // Modul mounten
    if (d.erleben.type === "module" && MODULES[d.erleben.module]) {
      var mount = document.getElementById("moduleMount");
      var revealFn = function () {
        var wrap = document.getElementById("revealWrap");
        if (wrap) wrap.classList.add("open");
      };
      MODULES[d.erleben.module](mount, moduleCtx(d.day, {
        quiz: d.erleben.quiz,
        reveal: gated ? revealFn : function () {}
      }));
    }

    // Tagebuch speichern (bei Eingabe)
    var jInput = document.getElementById("journalInput");
    jInput.addEventListener("input", function () {
      S.journal = S.journal || {};
      S.journal[d.day] = jInput.value;
      saveState();
    });

    // Buttons
    var completeBtn = document.getElementById("completeBtn");
    if (completeBtn) completeBtn.onclick = function () {
      S.completed = S.completed || [];
      if (S.completed.indexOf(d.day) === -1) S.completed.push(d.day);
      saveState();
      showDay(d.day);
    };
    var prevBtn = document.getElementById("prevBtn");
    if (prevBtn) prevBtn.onclick = function () { showDay(dayNr - 1); };
    var nextBtn = document.getElementById("nextBtn");
    if (nextBtn) nextBtn.onclick = function () { showDay(dayNr + 1); };
    document.getElementById("overviewBtn").onclick = showOverview;

    window.scrollTo(0, 0);
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------- Start ---------- */
  // Code aus der URL einlösen (Custom Link / QR: .../index.html?code=XYZ)
  var urlCode = new URLSearchParams(window.location.search).get("code");
  if (urlCode && !S.code && urlCode.trim().length >= 3) {
    S.code = urlCode.trim().toUpperCase();
    S.start = S.start || new Date().toISOString();
    S.preview = ["VORSCHAU", "PREVIEW", "DEMO"].indexOf(S.code) !== -1;
    S.completed = S.completed || [];
    S.journal = S.journal || {};
    saveState();
  }
  if (S.code) showOverview();
  else showStart();
})();
