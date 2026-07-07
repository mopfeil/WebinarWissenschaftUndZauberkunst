/* v0.2 ========================================================
   Staunen lernen – Interaktive Demo-Module
   Jedes Modul: function(container, ctx)
   ctx: { day, getData(key), setData(key, value) }  (persistiert in localStorage)
   ============================================================ */

window.WUZ_MODULES = (function () {

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  /* ---------------------------------------------------------
     Modul: Magnetische Finger (geführte Übung mit Animation)
     --------------------------------------------------------- */
  function magneticFingers(container, ctx) {
    var step = 0;
    var timer = null;

    var steps = [
      {
        text: "<strong>Schritt 1 – Setup:</strong> Verschränke die Finger beider Hände fest ineinander. " +
              "Strecke dann beide Zeigefinger gerade nach oben – mit etwa 2–3 cm Abstand zwischen den Fingerspitzen.",
        btn: "Bereit – weiter"
      },
      {
        text: "<strong>Schritt 2 – Die Suggestion:</strong> Stell dir vor, auf deinen Fingerspitzen kleben zwei " +
              "extrem starke Magnete. Ein Nordpol, ein Südpol. Spür, wie die Magnetkraft an deinen Fingern zieht. " +
              "Mit jedem Atemzug wird das Feld stärker. Die Finger wollen zusammen …<br><br>" +
              "<em>Schau auf deine Finger – nicht auf den Bildschirm. Die Animation läuft 45 Sekunden.</em>",
        btn: "Suggestion starten",
        timed: true
      },
      {
        text: "<strong>Schritt 3 – Beobachtung:</strong> Was ist passiert?",
        btn: null,
        result: true
      }
    ];

    function render() {
      container.innerHTML = "";
      var s = steps[step];
      container.appendChild(el("div", "", "<p>" + s.text + "</p>"));

      if (step === 1) {
        var stage = el("div", "fingers-stage");
        stage.appendChild(el("div", "magnet-hint", "N&nbsp;&nbsp;⟶&nbsp;&nbsp;&nbsp;&nbsp;⟵&nbsp;&nbsp;S"));
        stage.appendChild(el("div", "finger left"));
        stage.appendChild(el("div", "finger right"));
        container.appendChild(stage);
        var track = el("div", "progress-track");
        var fill = el("div", "progress-fill");
        track.appendChild(fill);
        container.appendChild(track);

        var controls = el("div", "mod-controls");
        var btn = el("button", "btn gold", s.btn);
        btn.onclick = function () {
          btn.disabled = true;
          stage.classList.add("converge");
          var t0 = Date.now(), dur = 45000;
          timer = setInterval(function () {
            var p = Math.min(100, (Date.now() - t0) / dur * 100);
            fill.style.width = p + "%";
            if (p >= 100) { clearInterval(timer); step = 2; render(); }
          }, 400);
        };
        var skip = el("button", "btn ghost small", "Überspringen");
        skip.onclick = function () { if (timer) clearInterval(timer); step = 2; render(); };
        controls.appendChild(btn);
        controls.appendChild(skip);
        container.appendChild(controls);
        return;
      }

      if (s.result) {
        var controls2 = el("div", "mod-controls");
        [["Sie haben sich deutlich bewegt!", "strong"],
         ["Ein bisschen", "some"],
         ["Gar nicht", "none"]].forEach(function (opt) {
          var b = el("button", "btn ghost", opt[0]);
          b.onclick = function () { showResult(opt[1]); };
          controls2.appendChild(b);
        });
        container.appendChild(controls2);
        var old = ctx.getData("mf_result");
        if (old) showResult(old, true);
        return;
      }

      var next = el("button", "btn", s.btn);
      next.onclick = function () { step++; render(); };
      container.appendChild(next);
    }

    function showResult(kind, silent) {
      if (!silent) ctx.setData("mf_result", kind);
      if (ctx.reveal) ctx.reveal();
      var msgs = {
        strong: "Willkommen im Club – so geht es fast allen. Deine Finger haben sich bewegt, ohne dass du es " +
                "entschieden hast. Merk dir dieses Gefühl. Die Erklärung folgt im Kurs.",
        some:   "Auch eine kleine Bewegung zählt – sie war nicht deine bewusste Entscheidung. " +
                "Probier es später nochmal in Ruhe: Je lebhafter die Vorstellung, desto stärker der Effekt.",
        none:   "Interessant – bei etwa 1 von 10 Menschen ist der Effekt schwach. Versuch es später nochmal " +
                "im Sitzen, mit geschlossenen Augen nach dem Lesen der Suggestion. Und beobachte: " +
                "Vielleicht war da doch ein feines Ziehen?"
      };
      var fb = container.querySelector(".mod-feedback");
      if (!fb) { fb = el("div", "mod-feedback good"); container.appendChild(fb); }
      fb.innerHTML = msgs[kind];
    }

    render();
  }

  /* ---------------------------------------------------------
     Modul: 2-4-6-Test (Tag 8) – Regel: drei aufsteigende Zahlen
     --------------------------------------------------------- */
  function wason246(container, ctx) {
    var attempts = ctx.getGlobal("wason_attempts") || [];

    container.innerHTML =
      '<p style="font-size:1.15rem; text-align:center;"><strong>2&nbsp;–&nbsp;4&nbsp;–&nbsp;6</strong> &nbsp;<span class="tag-ja">JA</span></p>';

    var form = el("div", "wason-inputs");
    var inputs = [];
    for (var i = 0; i < 3; i++) {
      var inp = el("input");
      inp.type = "number";
      inp.placeholder = ["a", "b", "c"][i];
      inputs.push(inp);
      form.appendChild(inp);
    }
    var testBtn = el("button", "btn", "Testen");
    form.appendChild(testBtn);
    container.appendChild(form);

    var log = el("div", "wason-log");
    container.appendChild(log);

    var ruleArea = el("div", "");
    ruleArea.innerHTML = "<p style='margin-top:18px'><strong>Wenn du ganz sicher bist:</strong> Wie lautet die Regel?</p>";
    var ruleInput = el("textarea", "wason-rule-input");
    ruleInput.placeholder = "Meine Regel lautet …";
    var savedRule = ctx.getGlobal("wason_rule");
    if (savedRule) ruleInput.value = savedRule;
    var ruleBtn = el("button", "btn gold", "Regel festhalten");
    ruleBtn.style.marginTop = "10px";
    var ruleMsg = el("div", "mod-feedback info");
    ruleMsg.style.display = "none";
    ruleArea.appendChild(ruleInput);
    ruleArea.appendChild(ruleBtn);
    ruleArea.appendChild(ruleMsg);
    container.appendChild(ruleArea);

    function renderLog() {
      log.innerHTML = "";
      attempts.forEach(function (a) {
        var row = el("div", "wason-entry");
        row.innerHTML = "<span>" + a.t.join(" – ") + "</span>" +
          "<span class='" + (a.ok ? "tag-ja'>JA" : "tag-nein'>NEIN") + "</span>";
        log.appendChild(row);
      });
    }

    testBtn.onclick = function () {
      var t = inputs.map(function (i) { return parseFloat(i.value); });
      if (t.some(isNaN)) return;
      var ok = t[0] < t[1] && t[1] < t[2];   // die geheime Regel
      attempts.push({ t: t, ok: ok });
      ctx.setGlobal("wason_attempts", attempts);
      renderLog();
      inputs.forEach(function (i) { i.value = ""; });
      inputs[0].focus();
    };

    if (savedRule && ctx.reveal) ctx.reveal();

    ruleBtn.onclick = function () {
      if (!ruleInput.value.trim()) return;
      ctx.setGlobal("wason_rule", ruleInput.value.trim());
      if (ctx.reveal) ctx.reveal();
      ruleMsg.style.display = "block";
      ruleMsg.innerHTML = "Festgehalten. <strong>Die Auflösung kommt morgen</strong> – und schau dir bis dahin " +
        "gern noch einmal deine Testliste an: Fällt dir etwas auf?";
    };

    renderLog();
  }

  /* ---------------------------------------------------------
     Modul: 2-4-6-Auflösung (Tag 9)
     --------------------------------------------------------- */
  function wason246Resolution(container, ctx) {
    var attempts = ctx.getGlobal("wason_attempts") || [];
    var rule = ctx.getGlobal("wason_rule") || "";
    var total = attempts.length;
    var neins = attempts.filter(function (a) { return !a.ok; }).length;

    container.innerHTML = "";

    if (total === 0) {
      container.appendChild(el("div", "placeholder-note",
        "Du hast das Zahlenrätsel von Tag 8 noch nicht gespielt. Geh am besten kurz zurück zu Tag 8 – " +
        "die Auflösung wirkt am stärksten, wenn du selbst getestet hast."));
    } else {
      var grid = el("div", "stat-grid");
      grid.appendChild(statBox(total, "Folgen getestet"));
      grid.appendChild(statBox(total - neins, "davon JA"));
      var nb = statBox(neins, "davon NEIN");
      if (neins === 0) nb.classList.add("gold");
      grid.appendChild(nb);
      container.appendChild(grid);

      var msg;
      if (neins === 0) {
        msg = "<strong>Alle deine Tests waren Bestätigungsversuche.</strong> Du hast " + total +
          " Folgen getestet – und keine einzige, bei der du ein NEIN erwartet hast. " +
          "Genau das tun fast alle Menschen. Und genau deshalb findet fast niemand die Regel.";
      } else {
        msg = "<strong>Bemerkenswert:</strong> " + neins + " deiner Tests haben ein NEIN kassiert. " +
          "Falls das Absicht war – Gratulation: Genau so testen Wissenschaftler. Ein NEIN verrät oft mehr als zehn JAs.";
      }
      container.appendChild(el("div", "mod-feedback info", msg));

      if (rule) {
        container.appendChild(el("div", "mod-feedback",
          "<strong>Deine Regel gestern:</strong> „" + escapeHtml(rule) + "“"));
      }
    }

    var revealBtn = el("button", "btn gold", "Die echte Regel zeigen");
    revealBtn.style.marginTop = "14px";
    var reveal = el("div", "mod-feedback good");
    reveal.style.display = "none";
    reveal.innerHTML = "<strong>Die Regel war: drei aufsteigende Zahlen.</strong> Mehr nicht. " +
      "1-2-3? JA. 5-80-4711? JA. 3-2-1? NEIN.<br><br>" +
      "Teste zum Abschluss gern noch ein paar Folgen, von denen du jetzt <em>weißt</em>, was sie ergeben – " +
      "und spür den Unterschied: Jetzt testest du wie ein Forscher.";
    revealBtn.onclick = function () {
      reveal.style.display = "block";
      revealBtn.disabled = true;
      ctx.setGlobal("wason_revealed", true);
      if (ctx.reveal) ctx.reveal();
    };
    container.appendChild(revealBtn);
    container.appendChild(reveal);
    if (ctx.getGlobal("wason_revealed")) {
      reveal.style.display = "block"; revealBtn.disabled = true;
      if (ctx.reveal) ctx.reveal();
    }

    function statBox(num, lbl) {
      var b = el("div", "stat-box");
      b.innerHTML = "<div class='num'>" + num + "</div><div class='lbl'>" + lbl + "</div>";
      return b;
    }
  }

  /* ---------------------------------------------------------
     Modul: Monty Hall
     --------------------------------------------------------- */
  function montyHall(container, ctx) {
    var stats = ctx.getData("mh_stats") || { stayW: 0, stayN: 0, switchW: 0, switchN: 0 };
    var state = null; // { car, picked, opened, phase }
    if (ctx.reveal && (stats.stayW + stats.stayN + stats.switchW + stats.switchN) > 0) ctx.reveal();

    container.innerHTML = "";
    var msg = el("div", "mh-message", "Wähle eine Tür.");
    var doorsWrap = el("div", "doors");
    var controls = el("div", "mod-controls");
    controls.style.justifyContent = "center";
    var statsWrap = el("div", "");
    container.appendChild(msg);
    container.appendChild(doorsWrap);
    container.appendChild(controls);
    container.appendChild(statsWrap);

    function newRound() {
      state = { car: Math.floor(Math.random() * 3), picked: null, opened: null, phase: "pick" };
      msg.textContent = "Wähle eine Tür.";
      renderDoors();
      controls.innerHTML = "";
    }

    function renderDoors(final) {
      doorsWrap.innerHTML = "";
      for (var i = 0; i < 3; i++) {
        (function (i) {
          var d = el("div", "door", String(i + 1));
          if (state.picked === i) d.classList.add("selected");
          var isOpen = (state.opened === i) || (final);
          if (isOpen) {
            d.classList.add("open");
            d.textContent = (i === state.car) ? "🚗" : "🐐";
          }
          if (state.phase === "pick") {
            d.onclick = function () { pick(i); };
          } else {
            d.classList.add("disabled");
          }
          doorsWrap.appendChild(d);
        })(i);
      }
    }

    function pick(i) {
      state.picked = i;
      // Moderator öffnet eine Ziegentür, die nicht gewählt wurde
      var options = [0, 1, 2].filter(function (j) { return j !== i && j !== state.car; });
      state.opened = options[Math.floor(Math.random() * options.length)];
      state.phase = "decide";
      renderDoors();
      msg.innerHTML = "Tür " + (state.opened + 1) + " hat eine Ziege. <strong>Bleibst du bei Tür " +
        (i + 1) + " – oder wechselst du?</strong>";
      controls.innerHTML = "";
      var stay = el("button", "btn ghost", "Bleiben");
      var sw = el("button", "btn gold", "Wechseln");
      stay.onclick = function () { finish(false); };
      sw.onclick = function () { finish(true); };
      controls.appendChild(stay);
      controls.appendChild(sw);
    }

    function finish(switched) {
      var finalPick = switched
        ? [0, 1, 2].filter(function (j) { return j !== state.picked && j !== state.opened; })[0]
        : state.picked;
      var won = finalPick === state.car;
      state.picked = finalPick;
      state.phase = "done";
      renderDoors(true);
      if (switched) { won ? stats.switchW++ : stats.switchN++; }
      else { won ? stats.stayW++ : stats.stayN++; }
      ctx.setData("mh_stats", stats);
      if (ctx.reveal) ctx.reveal();
      msg.innerHTML = won
        ? "🎉 <strong>Gewonnen!</strong> Das Auto war hinter Tür " + (state.car + 1) + "."
        : "🐐 <strong>Eine Ziege.</strong> Das Auto war hinter Tür " + (state.car + 1) + ".";
      controls.innerHTML = "";
      var again = el("button", "btn", "Nochmal spielen");
      again.onclick = newRound;
      controls.appendChild(again);
      renderStats();
    }

    function renderStats() {
      var sTot = stats.stayW + stats.stayN;
      var wTot = stats.switchW + stats.switchN;
      var html = "<div class='stat-grid'>" +
        box(sTot ? Math.round(stats.stayW / sTot * 100) + " %" : "–", "Gewinnquote „Bleiben“ (" + sTot + " Spiele)") +
        box(wTot ? Math.round(stats.switchW / wTot * 100) + " %" : "–", "Gewinnquote „Wechseln“ (" + wTot + " Spiele)") +
        "</div>";
      statsWrap.innerHTML = html;

      var simBtn = el("button", "btn ghost", "🤖 1000 Runden simulieren");
      simBtn.onclick = function () {
        var res = { stayW: 0, switchW: 0 };
        for (var k = 0; k < 1000; k++) {
          var car = Math.floor(Math.random() * 3);
          var pickd = Math.floor(Math.random() * 3);
          if (pickd === car) res.stayW++;      // Bleiben gewinnt
          else res.switchW++;                   // Wechseln gewinnt
        }
        statsWrap.appendChild(el("div", "mod-feedback good",
          "<strong>1000 simulierte Runden:</strong> Bleiben hätte " + res.stayW +
          "-mal gewonnen (" + Math.round(res.stayW / 10) + " %), Wechseln " + res.switchW +
          "-mal (" + Math.round(res.switchW / 10) + " %). Die Zwei-Drittel-Regel ist kein Zufall – sie ist Mathematik."));
        simBtn.disabled = true;
      };
      statsWrap.appendChild(simBtn);

      function box(num, lbl) {
        return "<div class='stat-box'><div class='num'>" + num + "</div><div class='lbl'>" + lbl + "</div></div>";
      }
    }

    newRound();
    renderStats();
  }

  /* ---------------------------------------------------------
     Modul: Generisches Quiz
     ctx.quiz: [{q, opts[], correct, expl}]
     --------------------------------------------------------- */
  function quiz(container, ctx) {
    var questions = ctx.quiz || [];
    var idx = 0, score = 0;
    var answered = ctx.getData("quiz_done");

    function renderQ() {
      container.innerHTML = "";
      if (idx >= questions.length) {
        ctx.setData("quiz_done", { score: score, total: questions.length });
        showSummary(score, questions.length);
        return;
      }
      var q = questions[idx];
      container.appendChild(el("div", "quiz-q", "Frage " + (idx + 1) + " von " + questions.length + ": " + q.q));
      q.opts.forEach(function (opt, i) {
        var b = el("button", "quiz-opt", opt);
        b.onclick = function () {
          if (container.dataset.locked === "1") return;
          container.dataset.locked = "1";
          if (i === q.correct) { b.classList.add("correct"); score++; }
          else {
            b.classList.add("wrong");
            container.querySelectorAll(".quiz-opt")[q.correct].classList.add("correct");
          }
          var fb = el("div", "mod-feedback info", q.expl);
          container.appendChild(fb);
          var next = el("button", "btn", idx + 1 < questions.length ? "Nächste Frage" : "Auswertung");
          next.style.marginTop = "12px";
          next.onclick = function () { container.dataset.locked = "0"; idx++; renderQ(); };
          container.appendChild(next);
        };
        container.appendChild(b);
      });
    }

    function showSummary(s, t) {
      var txt;
      if (s === t) txt = "Perfekt – alle " + t + " richtig! ✦";
      else if (s >= t * 0.6) txt = s + " von " + t + " – sehr solide. Die Erklärungen zu den anderen lohnen einen zweiten Blick.";
      else txt = s + " von " + t + " – kein Problem: Es geht ums Erinnern, nicht ums Benoten. Schau gern in die Tage zurück.";
      container.innerHTML = "";
      container.appendChild(el("div", "mod-feedback good", "<strong>Dein Ergebnis:</strong> " + txt));
      var again = el("button", "btn ghost small", "Quiz wiederholen");
      again.style.marginTop = "10px";
      again.onclick = function () { idx = 0; score = 0; renderQ(); };
      container.appendChild(again);
    }

    if (answered) { showSummary(answered.score, answered.total); }
    else renderQ();
  }

  /* --------------------------------------------------------- */

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  return {
    magnetic_fingers: magneticFingers,
    wason246: wason246,
    wason246_resolution: wason246Resolution,
    montyhall: montyHall,
    quiz: quiz
  };
})();
