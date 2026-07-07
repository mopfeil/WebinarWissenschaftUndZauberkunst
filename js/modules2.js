/* ============================================================
   Staunen lernen – Demo-Module, Teil 2
   Ergänzt window.WUZ_MODULES um die restlichen Tages-Module.
   Konvention: jedes Modul ruft ctx.reveal() auf, sobald der
   Staun-/Erlebensteil abgeschlossen ist.
   ============================================================ */

(function () {
  var M = window.WUZ_MODULES;

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function reveal(ctx) { if (ctx.reveal) ctx.reveal(); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------------------------------------------------------
     Tag 4: Kontrast-Illusion (zwei identische Grautöne)
     --------------------------------------------------------- */
  M.contrast_illusion = function (container, ctx) {
    container.innerHTML = "";
    var stage = el("div", "contrast-stage");
    var dark = el("div", "contrast-half"); dark.style.background = "#3A3A3A";
    var light = el("div", "contrast-half"); light.style.background = "#DCDCDC";
    dark.appendChild(el("div", "contrast-sq"));
    light.appendChild(el("div", "contrast-sq"));
    var bridge = el("div", "contrast-bridge");
    stage.appendChild(dark); stage.appendChild(light); stage.appendChild(bridge);
    container.appendChild(stage);

    var q = el("div", "cards-question", "Welches der beiden Quadrate ist heller?");
    container.appendChild(q);
    var controls = el("div", "mod-controls");
    controls.style.justifyContent = "center";
    var fb = el("div", "mod-feedback info");
    fb.style.display = "none";

    [["Das linke", "left"], ["Das rechte", "right"], ["Sie sind gleich", "equal"]].forEach(function (opt) {
      var b = el("button", "btn ghost", opt[0]);
      b.onclick = function () { answer(opt[1]); };
      controls.appendChild(b);
    });
    container.appendChild(controls);
    container.appendChild(fb);

    function answer(kind) {
      ctx.setData("ci_answer", kind);
      controls.innerHTML = "";
      fb.style.display = "block";
      fb.innerHTML = (kind === "equal"
        ? "Richtig geraten – oder gewusst? Die meisten Menschen sehen das linke Quadrat deutlich heller. "
        : "So geht es fast allen: Ein Quadrat wirkt klar heller. ") +
        "<strong>Beide Quadrate haben exakt denselben Grauton (#787878).</strong> Glaubst du nicht? Der Beweis:";
      var proofBtn = el("button", "btn gold", "Beweis: Quadrate verbinden");
      proofBtn.style.marginTop = "10px";
      proofBtn.onclick = function () {
        bridge.classList.add("show");
        proofBtn.disabled = true;
        setTimeout(function () {
          fb.innerHTML += "<br><br>Der Balken hat durchgehend dieselbe Farbe – und verbindet beide Quadrate " +
            "nahtlos. Dein Gehirn hat die Umgebung „herausgerechnet“ und dabei zwei verschiedene " +
            "Helligkeiten <em>konstruiert</em>.";
          reveal(ctx);
        }, 1300);
      };
      fb.appendChild(document.createElement("br"));
      fb.appendChild(proofBtn);
    }

    if (ctx.getData("ci_answer")) { answer(ctx.getData("ci_answer")); bridge.classList.add("show"); reveal(ctx); }
  };

  /* ---------------------------------------------------------
     Tag 5: Charpentier-Gewichtsillusion (Bastel-Übung)
     --------------------------------------------------------- */
  M.charpentier = function (container, ctx) {

    var DIAGRAM =
      '<svg class="build-svg" viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg">' +
      // --- Panel 1: Aufbau ---
      '<text x="115" y="22" text-anchor="middle" font-size="15" font-weight="bold" fill="#1E3C6E">1. Bauen</text>' +
      // Stapel
      '<rect x="55" y="150" width="120" height="34" rx="4" fill="#E8D4B8" stroke="#B89868" stroke-width="2"/>' +
      '<rect x="55" y="112" width="120" height="34" rx="4" fill="#E8D4B8" stroke="#B89868" stroke-width="2"/>' +
      '<rect x="55" y="74"  width="120" height="34" rx="4" fill="#F5E2C0" stroke="#B89868" stroke-width="2"/>' +
      // Münzen in der obersten
      '<circle cx="90" cy="91" r="9" fill="#C89B14" stroke="#8A6A0A"/>' +
      '<circle cx="112" cy="91" r="9" fill="#D9AF2B" stroke="#8A6A0A"/>' +
      '<circle cx="134" cy="91" r="9" fill="#C89B14" stroke="#8A6A0A"/>' +
      '<circle cx="152" cy="91" r="9" fill="#D9AF2B" stroke="#8A6A0A"/>' +
      // Gummiband (senkrecht um den Stapel)
      '<ellipse cx="115" cy="129" rx="68" ry="62" fill="none" stroke="#B3261E" stroke-width="3" stroke-dasharray="1 0"/>' +
      // Beschriftungen
      '<text x="225" y="95" font-size="12" fill="#B3261E">⟵ die SCHWERE Schachtel' +
      '<tspan x="225" dy="14">liegt OBEN (Münzen rein!)</tspan></text>' +
      '<text x="225" y="150" font-size="12" fill="#5A6478">⟵ zwei leere Schachteln</text>' +
      '<text x="225" y="196" font-size="12" fill="#B3261E">⟵ Gummiband längs herum</text>' +
      // --- Panel 2: Testen ---
      '<text x="450" y="22" text-anchor="middle" font-size="15" font-weight="bold" fill="#1E3C6E">2. Testen</text>' +
      // Test A: Stapel heben
      '<rect x="395" y="118" width="70" height="18" rx="3" fill="#F5E2C0" stroke="#B89868"/>' +
      '<rect x="395" y="138" width="70" height="18" rx="3" fill="#E8D4B8" stroke="#B89868"/>' +
      '<rect x="395" y="158" width="70" height="18" rx="3" fill="#E8D4B8" stroke="#B89868"/>' +
      '<path d="M430 105 L430 75" stroke="#1E3C6E" stroke-width="3" marker-end="none"/>' +
      '<path d="M422 84 L430 72 L438 84" fill="none" stroke="#1E3C6E" stroke-width="3"/>' +
      '<text x="430" y="196" text-anchor="middle" font-size="12" fill="#5A6478">A: erst den ganzen</text>' +
      '<text x="430" y="210" text-anchor="middle" font-size="12" fill="#5A6478">Stapel heben</text>' +
      // Test B: einzelne heben
      '<rect x="490" y="158" width="60" height="16" rx="3" fill="#F5E2C0" stroke="#B89868"/>' +
      '<circle cx="508" cy="166" r="5" fill="#C89B14"/>' +
      '<circle cx="522" cy="166" r="5" fill="#D9AF2B"/>' +
      '<path d="M520 145 L520 115" stroke="#C89B14" stroke-width="3"/>' +
      '<path d="M512 124 L520 112 L528 124" fill="none" stroke="#C89B14" stroke-width="3"/>' +
      '<text x="520" y="196" text-anchor="middle" font-size="12" fill="#5A6478">B: dann NUR die</text>' +
      '<text x="520" y="210" text-anchor="middle" font-size="12" fill="#5A6478">schwere oberste</text>' +
      '</svg>';

    function renderBuild() {
      container.innerHTML =
        "<p><strong>Bau dir deine Illusion (3 Minuten):</strong></p>" +
        "<ol class='mod-steps'>" +
        "<li><strong>Füllen:</strong> Leg die Münzen/Schrauben (ca. 50 g) in <em>eine</em> Schachtel. Die anderen zwei bleiben leer. Alle drei müssen von außen identisch aussehen.</li>" +
        "<li><strong>Stapeln:</strong> Die <em>schwere Schachtel nach oben</em>, die zwei leeren darunter. Gummiband längs um den Stapel, damit er zusammenhält.</li>" +
        "</ol>" + DIAGRAM +
        "<ol class='mod-steps' start='3'>" +
        "<li><strong>Test A:</strong> Heb den ganzen Stapel am Gummiband-Paket ein paarmal an. Merk dir genau, wie schwer er sich anfühlt.</li>" +
        "<li><strong>Test B:</strong> Nimm das Gummiband ab und heb <em>nur die oberste</em> (schwere) Schachtel – auf dieselbe Art, mit derselben Hand.</li>" +
        "</ol>";

      var q = el("div", "cards-question", "Und? Wie fühlt sich die einzelne Schachtel im Vergleich zum ganzen Stapel an?");
      container.appendChild(q);
      var controls = el("div", "mod-controls");
      controls.style.justifyContent = "center";
      [["Deutlich schwerer!", "heavier"], ["Etwa gleich", "same"], ["Leichter", "lighter"]].forEach(function (opt) {
        var b = el("button", "btn ghost", opt[0]);
        b.onclick = function () { felt(opt[1]); };
        controls.appendChild(b);
      });
      container.appendChild(controls);

      var noMat = el("button", "btn small ghost", "Kein Material zur Hand? → Kurz-Simulation");
      noMat.style.display = "block";
      noMat.style.margin = "14px auto 0";
      noMat.onclick = renderSim;
      container.appendChild(noMat);

      var fb = el("div", "");
      fb.id = "chFeedback";
      container.appendChild(fb);
    }

    function felt(kind, silent) {
      if (!silent) ctx.setData("ch_felt", kind);
      var fb = container.querySelector("#chFeedback") || container;
      var msgs = {
        heavier: "<strong>Willkommen in der Charpentier-Illusion!</strong> Die einzelne Schachtel wiegt " +
          "natürlich <em>weniger</em> als der ganze Stapel – aber sie fühlt sich schwerer an. " +
          "So geht es fast allen Menschen, und der Effekt nutzt sich kaum ab.",
        same: "Interessant – „etwa gleich“ ist physikalisch schon eine Illusion: Die einzelne Schachtel " +
          "wiegt nur gut die Hälfte des Stapels (50 g gegen ~56 g plus zwei Schachteln). " +
          "Dass sie sich nicht klar leichter anfühlt, IST der Effekt.",
        lighter: "Du bist eine seltene Ausnahme – oder dein Gewicht ist zu leicht geraten. Probier es mit " +
          "mehr Münzen (die schwere Schachtel sollte ~10-mal so schwer sein wie eine leere) und heb beide Male " +
          "gleich schnell und mit derselben Hand."
      };
      var box = el("div", "mod-feedback good", msgs[kind] +
        "<br><br><strong>Vorführ-Tipp:</strong> Lass heute noch jemanden erst den Stapel, dann die einzelne " +
        "Schachtel heben – und beobachte das Gesicht. Du hast jetzt eine Illusion in der Hosentasche.");
      fb.innerHTML = "";
      fb.appendChild(box);
      reveal(ctx);
    }

    function renderSim() {
      container.innerHTML =
        "<p><em>Die Kurz-Simulation – aber bau es wirklich nach, sobald du Schachteln hast; " +
        "gefühlt ist der Effekt zehnmal stärker als erklärt.</em></p>";
      var gaugeWrap = el("div", "gauge-wrap");
      var track = el("div", "gauge-track");
      var fill = el("div", "gauge-fill");
      track.appendChild(fill);
      var label = el("div", "gauge-label", "gefühltes Gewicht");
      gaugeWrap.appendChild(track); gaugeWrap.appendChild(label);
      container.appendChild(gaugeWrap);
      var controls = el("div", "mod-controls");
      controls.style.justifyContent = "center";
      container.appendChild(controls);
      var fb = el("div", "mod-feedback info");
      fb.style.display = "none";
      container.appendChild(fb);
      var step1 = el("button", "btn", "1) Alle drei zusammen heben");
      var step2 = el("button", "btn", "2) Nur die oberste heben");
      step2.disabled = true;
      controls.appendChild(step1); controls.appendChild(step2);
      step1.onclick = function () {
        fill.style.width = "42%";
        label.textContent = "Alle drei zusammen: fühlt sich mittel an.";
        step1.disabled = true; step2.disabled = false;
      };
      step2.onclick = function () {
        fill.style.width = "78%";
        label.textContent = "Nur die oberste: fühlt sich DEUTLICH schwerer an!";
        step2.disabled = true;
        fb.style.display = "block";
        fb.innerHTML = "Die einzelne Schachtel enthält fast das ganze Gewicht. Dein Gehirn erwartet beim " +
          "Einzelheben ein Drittel – und bekommt 90 %. Die enttäuschte Erwartung fühlt sich wie Mehrgewicht an.";
        ctx.setData("ch_felt", "sim");
        reveal(ctx);
      };
    }

    var old = ctx.getData("ch_felt");
    renderBuild();
    if (old && old !== "sim") { felt(old, true); }
    else if (old === "sim") { reveal(ctx); }
  };

  /* ---------------------------------------------------------
     Tag 6: Der 21-Karten-Trick
     --------------------------------------------------------- */
  M.cards21 = function (container, ctx) {
    var SUITS = [["♠", false], ["♥", true], ["♦", true], ["♣", false]];
    var RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "B", "D", "K", "A"];

    function makeDeck() {
      var all = [];
      SUITS.forEach(function (s) {
        RANKS.forEach(function (r) { all.push({ label: r + s[0], red: s[1] }); });
      });
      // 21 zufällige Karten
      for (var i = all.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = all[i]; all[i] = all[j]; all[j] = tmp;
      }
      return all.slice(0, 21);
    }

    var cards = makeDeck();
    var round = 0;

    function dealCols() {
      var cols = [[], [], []];
      cards.forEach(function (c, i) { cols[i % 3].push(c); });
      return cols;
    }

    function render() {
      container.innerHTML = "";
      if (round === 0) {
        container.appendChild(el("div", "", "<p><strong>Such dir in Gedanken eine der 21 Karten aus.</strong> " +
          "Nicht anklicken – nur merken! Dann sag mir dreimal, in welcher Spalte deine Karte liegt.</p>"));
      }
      if (round >= 3) { revealCard(); return; }
      container.appendChild(el("div", "cards-question",
        "Runde " + (round + 1) + " von 3: In welcher Spalte liegt deine Karte? (Spalte anklicken)"));
      var cols = dealCols();
      var wrap = el("div", "cards-cols");
      cols.forEach(function (col, ci) {
        var colEl = el("div", "cards-col");
        col.forEach(function (c) {
          colEl.appendChild(el("div", "playing-card" + (c.red ? " red" : ""), c.label));
        });
        colEl.onclick = function () {
          var others = [0, 1, 2].filter(function (x) { return x !== ci; });
          cards = cols[others[0]].concat(cols[ci], cols[others[1]]);
          round++;
          render();
        };
        wrap.appendChild(colEl);
      });
      container.appendChild(wrap);
    }

    function revealCard() {
      var c = cards[10]; // nach 3 Runden liegt die gedachte Karte exakt in der Mitte
      container.innerHTML = "<div class='cards-question'>Ich habe deine Karte gefunden. Bereit?</div>";
      var btn = el("button", "btn gold", "✦ Zeig sie mir");
      btn.style.display = "block"; btn.style.margin = "0 auto";
      btn.onclick = function () {
        container.innerHTML =
          "<div style='text-align:center'><p>Deine Karte ist …</p>" +
          "<div class='playing-card big" + (c.red ? " red" : "") + "'>" + c.label + "</div>" +
          "<p style='margin-top:14px'><em>Stimmt's?</em> Du hast alles gesehen – jede Karte, jeden Schritt. " +
          "Und kannst es (wahrscheinlich) trotzdem nicht erklären. Genau dieses Kribbeln ist die " +
          "<strong>Information Gap</strong>.</p></div>";
        var again = el("button", "btn ghost small", "Nochmal spielen");
        again.style.display = "block"; again.style.margin = "10px auto";
        again.onclick = function () { cards = makeDeck(); round = 0; render(); };
        container.appendChild(again);
        ctx.setData("c21_done", true);
        reveal(ctx);
      };
      container.appendChild(btn);
    }

    if (ctx.getData("c21_done")) reveal(ctx);
    render();
  };

  /* ---------------------------------------------------------
     Tag 10: Change Blindness (Flicker-Paradigma)
     --------------------------------------------------------- */
  M.change_blindness = function (container, ctx) {
    container.innerHTML = "<p><strong>In dieser Szene verändert sich fortlaufend ein Objekt</strong> – es " +
      "verschwindet und taucht wieder auf. Klick es an, sobald du es gefunden hast!</p>";

    var stage = el("div", "cb-stage");
    container.appendChild(stage);
    var fb = el("div", "mod-feedback info");
    fb.style.display = "none";
    container.appendChild(fb);

    var COLORS = ["#1E3C6E", "#C89B14", "#2E6E4A", "#8C5FA0", "#B3261E", "#00796B", "#E07B00"];
    var shapes = [];
    var changingIdx;
    var found = false;
    var startTime = Date.now();
    var flickTimer = null;

    function build() {
      stage.innerHTML = "";
      shapes = [];
      var W = stage.clientWidth || 440, H = 300;
      for (var i = 0; i < 14; i++) {
        var s = el("div", "cb-shape");
        var size = 26 + Math.random() * 34;
        s.style.width = size + "px";
        s.style.height = size + "px";
        s.style.left = Math.random() * (W - size - 10) + 5 + "px";
        s.style.top = Math.random() * (H - size - 10) + 5 + "px";
        s.style.background = COLORS[i % COLORS.length];
        if (Math.random() < 0.5) s.style.borderRadius = "50%";
        (function (idx) {
          s.onclick = function () { clicked(idx); };
        })(i);
        stage.appendChild(s);
        shapes.push(s);
      }
      changingIdx = Math.floor(Math.random() * shapes.length);
      // Das sich ändernde Objekt eher groß machen, damit es fair bleibt
      shapes[changingIdx].style.width = "44px";
      shapes[changingIdx].style.height = "44px";
    }

    function startFlicker() {
      var blank = el("div", "cb-blank");
      stage.appendChild(blank);
      var phase = 0; // 0: A, 1: blank, 2: B, 3: blank
      flickTimer = setInterval(function () {
        phase = (phase + 1) % 4;
        blank.style.opacity = (phase === 1 || phase === 3) ? "1" : "0";
        shapes[changingIdx].style.visibility = (phase === 2) ? "hidden" : "visible";
      }, 500);
    }

    function clicked(idx) {
      if (found) return;
      if (idx === changingIdx) {
        found = true;
        clearInterval(flickTimer);
        shapes.forEach(function (s) { s.style.visibility = "visible"; });
        var blank = stage.querySelector(".cb-blank");
        if (blank) blank.style.opacity = "0";
        shapes[changingIdx].style.outline = "4px solid #C89B14";
        var secs = Math.round((Date.now() - startTime) / 1000);
        fb.style.display = "block";
        fb.className = "mod-feedback good";
        fb.innerHTML = "<strong>Gefunden – nach " + secs + " Sekunden.</strong> " +
          (secs > 12
            ? "Und das, obwohl das Objekt die ganze Zeit direkt vor dir verschwand und wieder auftauchte. "
            : "Gut! Die meisten brauchen deutlich länger – ") +
          "Ohne den kurzen grauen „Blink“ zwischen den Bildern hättest du es sofort gesehen. " +
          "Die Unterbrechung löscht das Veränderungssignal – und ohne Signal findet dein Scheinwerfer das Ziel nur durch mühsames Absuchen.";
        ctx.setData("cb_secs", secs);
        reveal(ctx);
      } else {
        fb.style.display = "block";
        fb.className = "mod-feedback info";
        fb.innerHTML = "Das Objekt bleibt gleich – such weiter! Tipp: systematisch absuchen statt aufs Gefühl warten.";
      }
    }

    var old = ctx.getData("cb_secs");
    if (old !== undefined) {
      fb.style.display = "block";
      fb.className = "mod-feedback good";
      fb.innerHTML = "Du hast das Objekt beim letzten Mal in " + old + " Sekunden gefunden. Gern nochmal spielen!";
      reveal(ctx);
    }

    setTimeout(function () { build(); startFlicker(); }, 50);
  };

  /* ---------------------------------------------------------
     Tag 12: Anker-Test (UNO/Afrika, klassisch nach Tversky & Kahneman)
     --------------------------------------------------------- */
  M.anchor_test = function (container, ctx) {
    var anchor = ctx.getData("an_anchor");
    if (anchor === undefined) {
      anchor = Math.random() < 0.5 ? 15 : 85;
      ctx.setData("an_anchor", anchor);
    }

    function phaseWheel() {
      container.innerHTML = "<p>Zuerst dreht sich das Glücksrad – es liefert eine <em>völlig zufällige</em> Zahl:</p>";
      var num = el("div", "big-number", "–");
      container.appendChild(num);
      var btn = el("button", "btn gold", "Rad drehen");
      btn.style.display = "block"; btn.style.margin = "0 auto";
      btn.onclick = function () {
        btn.disabled = true;
        var spins = 0;
        var t = setInterval(function () {
          num.textContent = Math.floor(Math.random() * 100);
          spins++;
          if (spins > 22) {
            clearInterval(t);
            num.textContent = anchor;
            setTimeout(phaseCompare, 900);
          }
        }, 90);
      };
      container.appendChild(btn);
    }

    function phaseCompare() {
      container.innerHTML =
        "<div class='big-number'>" + anchor + "</div>" +
        "<p class='cards-question'>Ist der Anteil der afrikanischen Staaten an allen UNO-Mitgliedern " +
        "<strong>höher oder niedriger</strong> als " + anchor + " %?</p>";
      var controls = el("div", "mod-controls");
      controls.style.justifyContent = "center";
      ["Höher", "Niedriger"].forEach(function (o) {
        var b = el("button", "btn ghost", o);
        b.onclick = phaseEstimate;
        controls.appendChild(b);
      });
      container.appendChild(controls);
    }

    function phaseEstimate() {
      container.innerHTML =
        "<p class='cards-question'>Und was schätzt du: Wie viel Prozent der UNO-Staaten liegen in Afrika?</p>";
      var wrap = el("div", "mod-controls");
      wrap.style.justifyContent = "center";
      var inp = el("input", "num-input");
      inp.type = "number"; inp.min = 0; inp.max = 100; inp.placeholder = "%";
      var btn = el("button", "btn", "Antworten");
      wrap.appendChild(inp); wrap.appendChild(btn);
      container.appendChild(wrap);
      btn.onclick = function () {
        var v = parseFloat(inp.value);
        if (isNaN(v)) return;
        ctx.setData("an_estimate", v);
        phaseReveal(v);
      };
    }

    function phaseReveal(v) {
      container.innerHTML = "";
      var grid = el("div", "stat-grid");
      grid.innerHTML =
        "<div class='stat-box'><div class='num'>" + anchor + "</div><div class='lbl'>dein „Zufalls“-Anker</div></div>" +
        "<div class='stat-box'><div class='num'>" + v + " %</div><div class='lbl'>deine Schätzung</div></div>" +
        "<div class='stat-box gold'><div class='num'>≈ 28 %</div><div class='lbl'>tatsächlich (54 von 193)</div></div>";
      container.appendChild(grid);
      container.appendChild(el("div", "mod-feedback info",
        "<strong>Das Rad war nicht zufällig:</strong> Es zeigt immer entweder 15 oder 85 – du hattest die " +
        (anchor === 15 ? "niedrige" : "hohe") + " Zahl. Im klassischen Experiment von Tversky & Kahneman schätzte die " +
        "15er-Gruppe im Mittel <strong>25 %</strong>, die 85er-Gruppe <strong>45 %</strong> – dieselbe Frage, " +
        "nur eine andere „zufällige“ Zahl davor. Wo hättest du mit dem anderen Anker gelegen?"));
      askRating();
      reveal(ctx);
    }

    // Bewertungsfrage für den Noise-Vergleich an Tag 22
    function askRating() {
      var done = ctx.getGlobal("noise_q1");
      var box = el("div", "");
      box.innerHTML = "<p style='margin-top:18px'><strong>Eine letzte, unabhängige Frage</strong> (merk dir nichts – einfach aus dem Bauch):<br>" +
        "„Die meisten Menschen sind im Grunde ehrlich.“ – Wie sehr stimmst du zu?</p>";
      var wrap = el("div", "slider-wrap");
      var val = el("div", "slider-val", done !== undefined ? done : "50");
      var slider = el("input");
      slider.type = "range"; slider.min = 0; slider.max = 100;
      slider.value = done !== undefined ? done : 50;
      slider.oninput = function () { val.textContent = slider.value; };
      wrap.appendChild(val); wrap.appendChild(slider);
      box.appendChild(wrap);
      var btn = el("button", "btn small", done !== undefined ? "Gespeichert ✓" : "Speichern");
      if (done !== undefined) btn.disabled = true;
      btn.onclick = function () {
        ctx.setGlobal("noise_q1", parseInt(slider.value, 10));
        btn.textContent = "Gespeichert ✓"; btn.disabled = true;
      };
      box.appendChild(btn);
      container.appendChild(box);
    }

    if (ctx.getData("an_estimate") !== undefined) phaseReveal(ctx.getData("an_estimate"));
    else phaseWheel();
  };

  /* ---------------------------------------------------------
     Tag 15: Testbar oder nicht? (Sortier-Spiel)
     --------------------------------------------------------- */
  M.testable_sort = function (container, ctx) {
    var ITEMS = [
      { s: "Pflanzen wachsen schneller, wenn man täglich mit ihnen spricht.", t: true,
        e: "Testbar: zwei Gruppen Pflanzen, eine wird besprochen – Wachstum messen." },
      { s: "Dieses Armband bringt deine Körperenergie ins Gleichgewicht.", t: false,
        e: "„Energie“ und „Gleichgewicht“ sind nicht messbar definiert – nichts könnte die Aussage je widerlegen." },
      { s: "Alle Schwäne sind weiß.", t: true,
        e: "Testbar: ein einziger schwarzer Schwan widerlegt sie. (Genau das geschah 1697 in Australien.)" },
      { s: "In meiner Garage lebt ein unsichtbarer Drache, der keinerlei messbare Spuren hinterlässt.", t: false,
        e: "Jede denkbare Prüfung ist per Definition ausgeschlossen – Carl Sagans berühmtes Beispiel für Unprüfbarkeit." },
      { s: "Kaffee nach 18 Uhr verschlechtert meinen Schlaf.", t: true,
        e: "Testbar am eigenen Körper: zwei Wochen protokollieren, mit und ohne Abendkaffee." },
      { s: "Alles geschieht aus einem bestimmten Grund.", t: false,
        e: "Was auch immer passiert – es „bestätigt“ die Aussage. Was sie widerlegen würde, lässt sich nicht angeben." },
      { s: "Bei Vollmond werden mehr Kinder geboren.", t: true,
        e: "Testbar: Geburtsstatistiken mit Mondphasen abgleichen. (Ergebnis übrigens: kein Effekt.)" },
      { s: "Homöopathische Mittel wirken besser als Placebo.", t: true,
        e: "Testbar – und vielfach getestet: In sauberen Doppelblindstudien zeigt sich kein Unterschied zum Placebo." },
      { s: "Das Universum wollte, dass ich diesen Job nicht bekomme.", t: false,
        e: "Nicht prüfbar: Es gibt keine Beobachtung, die zwischen „Universum wollte es“ und „Zufall“ unterscheiden könnte." },
      { s: "In unserer Stadt regnet es am Wochenende häufiger als unter der Woche.", t: true,
        e: "Testbar: Wetterdaten nach Wochentagen auswerten." }
    ];

    var answered = ctx.getData("ts_score");
    container.innerHTML = "<p><strong>Testbar oder nicht?</strong> Entscheide bei jeder Aussage: " +
      "Könnte man angeben, welche Beobachtung sie <em>widerlegen</em> würde?</p>";

    var score = 0, count = 0;
    var list = el("div", "");
    container.appendChild(list);
    var summary = el("div", "mod-feedback good");
    summary.style.display = "none";
    container.appendChild(summary);

    ITEMS.forEach(function (item) {
      var row = el("div", "sort-item");
      row.appendChild(el("div", "stmt", "„" + item.s + "“"));
      var btns = el("div", "sort-btns");
      var fb = el("div", "");
      [["Testbar", true], ["Nicht testbar", false]].forEach(function (o) {
        var b = el("button", "btn ghost small", o[0]);
        b.onclick = function () {
          if (row.dataset.done) return;
          row.dataset.done = "1";
          var correct = (o[1] === item.t);
          if (correct) score++;
          count++;
          row.classList.add(correct ? "right" : "wrong-a");
          fb.innerHTML = "<div class='mod-feedback " + (correct ? "good" : "info") + "'>" +
            (correct ? "✓ " : "✗ Diese gilt als " + (item.t ? "testbar" : "nicht testbar") + ". ") +
            item.e + "</div>";
          if (count === ITEMS.length) finish();
        };
        btns.appendChild(b);
      });
      row.appendChild(btns);
      row.appendChild(fb);
      list.appendChild(row);
    });

    function finish() {
      ctx.setData("ts_score", score);
      summary.style.display = "block";
      summary.innerHTML = "<strong>" + score + " von " + ITEMS.length + " richtig.</strong> " +
        "Die Kernfrage lohnt sich bei jeder Behauptung im Alltag: <em>Was müsste passieren, damit sie falsch wäre?</em>";
      reveal(ctx);
    }

    if (answered !== undefined) {
      summary.style.display = "block";
      summary.innerHTML = "Beim letzten Durchgang: <strong>" + answered + " von " + ITEMS.length + "</strong> richtig. Gern nochmal!";
      reveal(ctx);
    }
  };

  /* ---------------------------------------------------------
     Tag 16: p-Hacking-Simulator (Gummibärchen & Konzentration)
     Methodik: Vorzeichentest über 20 Paare pro Farbe.
     Signifikant (p < 0,05 zweiseitig), wenn ≥ 15 oder ≤ 5 der
     20 Gummibärchen-Personen besser abschneiden.
     --------------------------------------------------------- */
  M.phacking = function (container, ctx) {
    var COLORS = [
      { n: "Rot", a: "Rote", c: "#D32F2F" }, { n: "Grün", a: "Grüne", c: "#388E3C" },
      { n: "Blau", a: "Blaue", c: "#1976D2" }, { n: "Gelb", a: "Gelbe", c: "#F0B90B" },
      { n: "Lila", a: "Lila", c: "#7B1FA2" }, { n: "Orange", a: "Orangefarbene", c: "#F57C00" },
      { n: "Rosa", a: "Rosafarbene", c: "#F06292" }, { n: "Türkis", a: "Türkise", c: "#00897B" },
      { n: "Braun", a: "Braune", c: "#6D4C41" }, { n: "Schwarz", a: "Schwarze", c: "#37474F" },
      { n: "Weiß", a: "Weiße", c: "#E8E4DC" }, { n: "Grau", a: "Graue", c: "#9E9E9E" },
      { n: "Mintgrün", a: "Mintgrüne", c: "#7BC9A6" }, { n: "Gold", a: "Goldene", c: "#C89B14" },
      { n: "Silber", a: "Silberne", c: "#AEB8C2" }, { n: "Violett", a: "Violette", c: "#8E24AA" },
      { n: "Magenta", a: "Magentafarbene", c: "#D81B60" }, { n: "Ocker", a: "Ockerfarbene", c: "#B8860B" },
      { n: "Beige", a: "Beigefarbene", c: "#D2B48C" }, { n: "Zyanblau", a: "Zyanblaue", c: "#00ACC1" }
    ];

    // Zweiseitiger p-Wert des Vorzeichentests (n = 20, faire Münze)
    function pTwoSided(k) {
      var n = 20;
      function C(n, r) { var x = 1; for (var i = 0; i < r; i++) x = x * (n - i) / (i + 1); return x; }
      var tail = 0;
      var kk = Math.max(k, n - k);
      for (var i = kk; i <= n; i++) tail += C(n, i);
      var p = 2 * tail / Math.pow(2, n);
      return Math.min(1, p);
    }
    function drawK() { // Binomial(20, 0.5)
      var k = 0;
      for (var i = 0; i < 20; i++) if (Math.random() < 0.5) k++;
      return k;
    }

    var tests = ctx.getData("ph_tests") || [];
    var done = tests.some(function (t) { return t.sig; });

    container.innerHTML =
      "<p><strong>Deine Forschungsfrage:</strong> Steigern Gummibärchen die Konzentration?</p>" +
      "<p><strong>Dein Studiendesign (pro Test):</strong> 40 Freiwillige, gelost in 20 Paare. In jedem Paar isst " +
      "eine Person <strong>zehn Gummibärchen einer Farbe</strong>, die andere bekommt nichts. Danach machen beide " +
      "denselben 3-Minuten-Konzentrationstest (Buchstaben-Durchstreichen). Du zählst: <em>In wie vielen der " +
      "20 Paare schneidet die Gummibärchen-Person besser ab?</em></p>" +
      "<p>Wenn Gummibärchen nichts bewirken, erwartest du <strong>etwa 10 von 20</strong> – mal 8, mal 12, reiner Zufall. " +
      "Als <strong>signifikant</strong> (p &lt; 0,05) gilt das Ergebnis erst ab <strong>15 oder mehr</strong> " +
      "(bzw. 5 oder weniger) – das passiert bei purem Zufall nur in ~4 % der Tests.</p>" +
      "<p>Dein erster Test mit <em>gemischten</em> Gummibärchen: 11 von 20 – nichts (p = 0,82). " +
      "Aber halt … vielleicht liegt es an der <strong>Farbe</strong>? Es gibt ja 20 Sorten. Teste sie einzeln!</p>";

    var btn = el("button", "btn gold", "Nächste Farbe testen 🐻");
    container.appendChild(btn);
    var log = el("div", "ph-log");
    container.appendChild(log);
    var fb = el("div", "mod-feedback good");
    fb.style.display = "none";
    container.appendChild(fb);
    var viz = el("div", "");
    container.appendChild(viz);

    function addRow(t, i) {
      var row = el("div", "ph-row" + (t.sig ? " sig" : ""));
      row.innerHTML = "<span><span class='ph-swatch' style='background:" + t.col + "'></span>" +
        (i + 1) + ". " + t.n + "</span>" +
        "<span>" + t.k + " von 20 besser · p = " + t.p.toFixed(3) + (t.sig ? " ★ SIGNIFIKANT!" : "") + "</span>";
      log.appendChild(row);
    }

    btn.onclick = function () {
      if (done || tests.length >= COLORS.length) return;
      var i = tests.length;
      var k = drawK();
      // Didaktische Absicherung: spätestens der 15. Test wird ein "Treffer"
      if (i >= 14 && !(k >= 15 || k <= 5)) k = 15 + Math.floor(Math.random() * 2);
      var p = pTwoSided(k);
      var sig = p < 0.05;
      var t = { n: COLORS[i].n, adj: COLORS[i].a, col: COLORS[i].c, k: k, p: p, sig: sig };
      tests.push(t);
      ctx.setData("ph_tests", tests);
      addRow(t, i);
      if (sig) { done = true; finish(t); }
    };

    function finish(hit) {
      btn.disabled = true;
      fb.style.display = "block";
      fb.innerHTML =
        "<strong>🎉 DURCHBRUCH! Schlagzeile morgen:</strong><br>" +
        "<em>„Studie beweist: " + hit.adj + " Gummibärchen steigern die Konzentration!“</em> " +
        "(" + hit.k + " von 20 Paaren, p = " + hit.p.toFixed(3) + ")<br><br>" +
        "Moment – schau dir erst die Gesamtbilanz an:";
      renderViz(hit);
      reveal(ctx);
    }

    function renderViz(hit) {
      viz.innerHTML = "<p style='margin-top:16px'><strong>Die Mengendarstellung: alle " + tests.length +
        " Tests, alle " + (tests.length * 20) + " Paare.</strong> Jedes Bärchen = ein Paar; " +
        "gefüllt = Gummibärchen-Person war besser. Die gestrichelte Linie ist die Signifikanz-Schwelle (15).</p>";

      tests.forEach(function (t) {
        var row = el("div", "bear-row" + (t.sig ? " sig" : ""));
        var label = el("span", "bear-label",
          "<span class='ph-swatch' style='background:" + t.col + "'></span>" + t.n);
        row.appendChild(label);
        var dots = el("span", "bear-dots");
        for (var j = 0; j < 20; j++) {
          var d = el("span", "bear-dot" + (j < t.k ? " filled" : ""));
          d.style.background = j < t.k ? t.col : "transparent";
          d.style.borderColor = t.col;
          if (j === 14) d.classList.add("threshold"); // Schwelle vor Bärchen 15
          dots.appendChild(d);
        }
        row.appendChild(dots);
        row.appendChild(el("span", "bear-count" + (t.sig ? " gold" : ""), t.k + "/20"));
        viz.appendChild(row);
      });

      var mean = tests.reduce(function (s, t) { return s + t.k; }, 0) / tests.length;
      viz.appendChild(el("div", "mod-feedback info",
        "<strong>Siehst du es?</strong> Fast alle Farben liegen dort, wo der Zufall sie hinlegt: " +
        "um die 10 von 20, mal 8, mal 12 (dein Durchschnitt über alles: " + mean.toFixed(1) + " – praktisch " +
        "die Zufallserwartung 10,0). <strong>" + hit.n + "</strong> hat es als einzige Farbe über die " +
        "15er-Schwelle geschafft – nicht, weil " + hit.adj.toLowerCase() + " Bärchen besonders sind, sondern weil " +
        "du <strong>" + tests.length + "-mal gewürfelt</strong> hast: Bei ~4 % Trefferchance pro Test ist nach " +
        tests.length + " Versuchen irgendein Ausreißer fast sicher. Hättest du <em>nur und vorab</em> " +
        hit.n + " getestet, wäre dasselbe Ergebnis tatsächlich bemerkenswert – genau deshalb verlangt seriöse " +
        "Forschung, die Hypothese <em>vor</em> der Datenerhebung festzulegen (Präregistrierung).<br><br>" +
        "<em>Die Simulation ist der xkcd-berühmten „Jelly-Bean-Studie“ nachempfunden – " +
        "Schlagzeile dort: „Grüne Gummibärchen verursachen Akne!“</em>"));
    }

    // Wiederherstellung
    if (tests.length) {
      tests.forEach(addRow);
      var hit = tests.filter(function (t) { return t.sig; })[0];
      if (hit) {
        btn.disabled = true;
        fb.style.display = "block";
        fb.innerHTML = "Dein „Durchbruch“ kam bei <strong>" + hit.n + "</strong> (Test " + tests.length + ").";
        renderViz(hit);
        reveal(ctx);
      }
    }
  };

  /* ---------------------------------------------------------
     Tag 17: Kalibrierungs-Quiz (80%-Konfidenzintervalle)
     --------------------------------------------------------- */
  M.calibration = function (container, ctx) {
    var QS = [
      { q: "Wie hoch ist die Zugspitze (in Metern)?", a: 2962, u: "m" },
      { q: "Wie lang ist der Rhein (in Kilometern)?", a: 1233, u: "km" },
      { q: "Wie viele Einwohner hat Australien (in Millionen)?", a: 26, u: "Mio." },
      { q: "In welchem Jahr druckte Gutenberg seine berühmte Bibel (ca.)?", a: 1454, u: "" },
      { q: "Wie weit ist der Mond im Mittel von der Erde entfernt (in km)?", a: 384400, u: "km" },
      { q: "Wie viele Knochen hat ein erwachsener Mensch?", a: 206, u: "" },
      { q: "In welchem Jahr wurde der Eiffelturm fertiggestellt?", a: 1889, u: "" },
      { q: "Wie tief ist der Marianengraben (in Metern)?", a: 10935, u: "m" },
      { q: "Wie viele Staaten hat Afrika?", a: 54, u: "" },
      { q: "Wie hoch ist die durchschnittliche Lebenserwartung in Deutschland (Jahre)?", a: 81, u: "Jahre" }
    ];
    var idx = 0, hits = 0, results = [];

    function renderQ() {
      container.innerHTML = "";
      if (idx >= QS.length) { finish(); return; }
      var q = QS[idx];
      container.appendChild(el("div", "quiz-q", "Frage " + (idx + 1) + " von " + QS.length + ": " + q.q));
      container.appendChild(el("p", "", "Gib ein Intervall an, in dem die Antwort <strong>zu 80 % sicher</strong> liegt:"));
      var wrap = el("div", "mod-controls");
      var lo = el("input", "num-input"); lo.type = "number"; lo.placeholder = "von …";
      var hi = el("input", "num-input"); hi.type = "number"; hi.placeholder = "bis …";
      var btn = el("button", "btn", "Weiter");
      wrap.appendChild(lo); wrap.appendChild(hi); wrap.appendChild(btn);
      container.appendChild(wrap);
      var fb = el("div", "");
      container.appendChild(fb);
      btn.onclick = function () {
        var l = parseFloat(lo.value), h = parseFloat(hi.value);
        if (isNaN(l) || isNaN(h) || l > h) {
          fb.innerHTML = "<div class='mod-feedback info'>Bitte gib eine Unter- und eine Obergrenze an (von ≤ bis).</div>";
          return;
        }
        var hit = q.a >= l && q.a <= h;
        if (hit) hits++;
        results.push({ q: q.q, a: q.a, u: q.u, l: l, h: h, hit: hit });
        idx++;
        renderQ();
      };
    }

    function finish() {
      ctx.setData("cal_hits", hits);
      container.innerHTML = "";
      var grid = el("div", "stat-grid");
      grid.innerHTML =
        "<div class='stat-box'><div class='num'>" + hits + "/10</div><div class='lbl'>Antworten im Intervall</div></div>" +
        "<div class='stat-box gold'><div class='num'>8/10</div><div class='lbl'>Ziel bei guter Kalibrierung</div></div>";
      container.appendChild(grid);
      var verdict;
      if (hits >= 7 && hits <= 9) verdict = "<strong>Stark kalibriert!</strong> Deine 80 %-Intervalle halten ziemlich genau, was sie versprechen.";
      else if (hits === 10) verdict = "<strong>Alle Treffer</strong> – klingt gut, heißt aber: Deine Intervalle waren vermutlich zu <em>breit</em> (Untervertrauen). Bei echten 80 %-Intervallen sollten ~2 danebenliegen.";
      else verdict = "<strong>" + hits + " von 10</strong> – wie die allermeisten Menschen: Die Intervalle waren zu <em>eng</em>. Das ist Overconfidence – wir halten unser Wissen für genauer, als es ist.";
      container.appendChild(el("div", "mod-feedback good", verdict));
      var det = el("div", "wason-log");
      results.forEach(function (r) {
        var row = el("div", "wason-entry");
        row.innerHTML = "<span style='flex:1'>" + r.q + "<br><small>Dein Intervall: " + r.l + "–" + r.h +
          " · richtig: <strong>" + r.a + " " + r.u + "</strong></small></span>" +
          "<span class='" + (r.hit ? "tag-ja'>✓" : "tag-nein'>✗") + "</span>";
        det.appendChild(row);
      });
      container.appendChild(det);
      reveal(ctx);
    }

    if (ctx.getData("cal_hits") !== undefined) {
      container.innerHTML = "<div class='mod-feedback good'>Beim letzten Durchgang: <strong>" +
        ctx.getData("cal_hits") + " von 10</strong> im Intervall. Gern nochmal – Kalibrierung ist Training.</div>";
      var btn = el("button", "btn ghost small", "Nochmal durchspielen");
      btn.onclick = function () { idx = 0; hits = 0; results = []; renderQ(); };
      container.appendChild(btn);
      reveal(ctx);
    } else renderQ();
  };

  /* ---------------------------------------------------------
     Tag 18: Das Newcomb-Becherspiel (die App als Prädiktor)
     --------------------------------------------------------- */
  M.becherspiel = function (container, ctx) {
    var stats = ctx.getData("nc_stats") || { rounds: 0, correct: 0, money: 0 };

    function intro() {
      container.innerHTML =
        "<p><strong>Die Regeln – bitte genau lesen, die Reihenfolge ist alles:</strong></p>" +
        "<ol class='mod-steps'>" +
        "<li>Unter Becher 1 liegt sichtbar eine Erdnuss 🥜 – sie steht für <strong>sichere 1.000 €</strong>.</li>" +
        "<li>Unter Becher 2 liegt ein Ball ⚽ für <strong>1.000.000 €</strong> – <em>oder nichts</em>.</li>" +
        "<li><strong>Ich habe bereits vorhergesagt, wie du gleich wählst</strong> – und Becher 2 danach befüllt: " +
        "Sage ich „nimmt nur Becher 2“ voraus, liegt der Ball darin. Sage ich „nimmt beide“ voraus, ist er leer. " +
        "Seitdem ist nichts mehr verändert worden.</li>" +
        "<li>Meine Vorhersagen lagen bisher bei <strong>99 % der Spieler richtig</strong>.</li>" +
        "</ol>" +
        "<p><strong>Du wählst jetzt:</strong> nur Becher 2 – oder beide Becher?</p>";
      renderCups(false);
    }

    function renderCups(revealed, choice, ballPresent) {
      var cups = el("div", "cups");
      var c1 = el("div", "cup-wrap" + (revealed ? " disabled" : ""));
      c1.innerHTML = "<div class='cup-content'>" + (revealed && (choice === "both") ? "🥜" : (revealed ? "🥜" : "")) + "</div>" +
        "<div class='cup'>🥤</div><div class='cup-label'>Becher 1<br>🥜 sicher 1.000 €</div>";
      var c2 = el("div", "cup-wrap" + (revealed ? " disabled" : ""));
      c2.innerHTML = "<div class='cup-content'>" + (revealed ? (ballPresent ? "⚽" : "&nbsp;·&nbsp;leer&nbsp;·") : "") + "</div>" +
        "<div class='cup'>🥤</div><div class='cup-label'>Becher 2<br>⚽ 1.000.000 € – oder nichts</div>";
      cups.appendChild(c1); cups.appendChild(c2);
      container.appendChild(cups);

      if (!revealed) {
        var controls = el("div", "mod-controls");
        controls.style.justifyContent = "center";
        var only2 = el("button", "btn gold", "Nur Becher 2");
        var both = el("button", "btn ghost", "Beide Becher");
        only2.onclick = function () { play("only2"); };
        both.onclick = function () { play("both"); };
        controls.appendChild(only2); controls.appendChild(both);
        container.appendChild(controls);
      }
    }

    function play(choice) {
      // Der "Prädiktor": trifft mit 95 % die tatsächliche Wahl
      var correct = Math.random() < 0.95;
      var predictedOnly2 = correct ? (choice === "only2") : (choice !== "only2");
      var ballPresent = predictedOnly2;
      var win = 0;
      if (choice === "only2") win = ballPresent ? 1000000 : 0;
      else win = 1000 + (ballPresent ? 1000000 : 0);
      stats.rounds++;
      if (correct) stats.correct++;
      stats.money += win;
      ctx.setData("nc_stats", stats);

      container.innerHTML = "<p class='cards-question'>Du nimmst " +
        (choice === "only2" ? "<strong>nur Becher 2</strong>" : "<strong>beide Becher</strong>") +
        ". Einen Moment … konnte ich das vorher wissen?</p>";
      renderCups(true, choice, ballPresent);

      var msg;
      if (choice === "only2" && ballPresent)
        msg = "⚽ <strong>Der Ball ist da: 1.000.000 €!</strong> Meine Vorhersage lautete „nimmt nur Becher 2“ – und der Ball lag längst darunter.";
      else if (choice === "only2" && !ballPresent)
        msg = "<strong>Leer – 0 €.</strong> Diesmal lag meine Vorhersage daneben (das passiert selten).";
      else if (choice === "both" && !ballPresent)
        msg = "<strong>Becher 2 ist leer – dir bleibt die Erdnuss: 1.000 €.</strong> Meine Vorhersage lautete „nimmt beide“ … und Becher 2 war deshalb nie gefüllt.";
      else
        msg = "🎉 <strong>1.001.000 € – du hast mich erwischt!</strong> Meine Vorhersage lag daneben (bei etwa 1 von 20 passiert das).";

      container.appendChild(el("div", "mod-feedback good", msg +
        "<br><br><strong>Bisher:</strong> " + stats.rounds + " Runde(n), Vorhersage traf " + stats.correct +
        "-mal (" + Math.round(stats.correct / stats.rounds * 100) + " %). Gesamtgewinn: " +
        stats.money.toLocaleString("de-DE") + " €"));

      var controls = el("div", "mod-controls");
      controls.style.justifyContent = "center";
      var again = el("button", "btn", "Nochmal spielen");
      again.onclick = intro;
      controls.appendChild(again);
      if (stats.rounds >= 2) {
        var wetten = el("button", "btn gold", "Weiter: Der Wetteinsatz →");
        wetten.onclick = phaseWette;
        controls.appendChild(wetten);
      }
      container.appendChild(controls);
    }

    function phaseWette() {
      container.innerHTML =
        "<p><strong>Der Wetteinsatz – jetzt wird es ernst:</strong> Stell dir vor, du müsstest ein <em>Los</em> " +
        "kaufen, um spielen zu dürfen. Es gibt zwei Sorten. Wie viel wärst du <strong>höchstens</strong> bereit zu zahlen?</p>";
      var wrap = el("div", "");
      var rows = [
        ["Los A: Du darfst (und musst) NUR Becher 2 nehmen", "bidOnly"],
        ["Los B: Du darfst (und musst) BEIDE Becher nehmen", "bidBoth"]
      ];
      var inputs = {};
      rows.forEach(function (r) {
        var row = el("div", "mod-controls");
        row.appendChild(el("span", "", r[0] + ": "));
        var inp = el("input", "num-input");
        inp.type = "number"; inp.min = 0; inp.placeholder = "€";
        inputs[r[1]] = inp;
        row.appendChild(inp);
        wrap.appendChild(row);
      });
      var btn = el("button", "btn gold", "Gebote abgeben");
      wrap.appendChild(btn);
      container.appendChild(wrap);
      var fb = el("div", "");
      container.appendChild(fb);

      btn.onclick = function () {
        var a = parseFloat(inputs.bidOnly.value), b = parseFloat(inputs.bidBoth.value);
        if (isNaN(a) || isNaN(b)) return;
        ctx.setData("nc_bids", { a: a, b: b });
        btn.disabled = true;
        var msg = "<strong>Deine Gebote:</strong> Los A (nur Becher 2): " + a.toLocaleString("de-DE") +
          " € · Los B (beide): " + b.toLocaleString("de-DE") + " €<br><br>";
        if (a > b) {
          msg += "Du bietest für das Ein-Becher-Los <strong>mehr</strong> – wie fast alle. Aber Moment: " +
            "Das Dominanz-Argument sagt, „beide nehmen“ bringt <em>in jeder denkbaren Welt</em> exakt 1.000 € mehr. " +
            "Dann müsste Los B logisch genau 1.000 € <em>teurer</em> sein als Los A. " +
            "<strong>Dein Geldbeutel hat gerade gegen das Dominanzprinzip gestimmt.</strong>";
        } else if (b > a + 900 && b < a + 1100) {
          msg += "Exakt die Dominanz-Logik: Los B genau ~1.000 € über Los A – du bist ein konsequenter Zwei-Becher-Typ. " +
            "Aber rechne kurz nach: Bei 99 % Trefferquote gewinnt Los A im Schnitt 990.000 €, Los B nur 11.000 €. " +
            "Würdest du wirklich für beide fast dasselbe zahlen?";
        } else {
          msg += "Interessante Preise! Zum Vergleich die Erwartungswerte bei 99 % Trefferquote: " +
            "Los A ≈ <strong>990.000 €</strong>, Los B ≈ <strong>11.000 €</strong>. " +
            "Und die Dominanz-Logik verlangt: B = A + 1.000 €. Beide Logiken zugleich gehen nicht – " +
            "dein Preis verrät, welcher du wirklich glaubst.";
        }
        fb.innerHTML = "<div class='mod-feedback good'>" + msg + "</div>";
        reveal(ctx);
      };
    }

    if (ctx.getData("nc_bids")) reveal(ctx);
    intro();
  };

  /* ---------------------------------------------------------
     Tag 19: Echter Zufall sieht falsch aus (Münzwürfe)
     --------------------------------------------------------- */
  M.streaks = function (container, ctx) {

    function realSeq(n) {
      var s = "";
      for (var i = 0; i < n; i++) s += Math.random() < 0.5 ? "K" : "Z";
      return s;
    }
    function fakeSeq(n) {
      // "menschlich": wechselt zu oft, vermeidet lange Läufe
      var s = Math.random() < 0.5 ? "K" : "Z";
      for (var i = 1; i < n; i++) {
        var last = s[s.length - 1];
        var run = 1;
        for (var j = s.length - 2; j >= 0 && s[j] === last; j--) run++;
        var pSwitch = run >= 2 ? 0.9 : 0.62;
        s += (Math.random() < pSwitch) ? (last === "K" ? "Z" : "K") : last;
      }
      return s;
    }
    function longestRun(s) {
      var max = 1, cur = 1;
      for (var i = 1; i < s.length; i++) {
        cur = (s[i] === s[i - 1]) ? cur + 1 : 1;
        if (cur > max) max = cur;
      }
      return max;
    }
    function altRate(s) {
      var alt = 0;
      for (var i = 1; i < s.length; i++) if (s[i] !== s[i - 1]) alt++;
      return alt / (s.length - 1);
    }

    var N = 40;
    var real = realSeq(N);
    // Sicherstellen, dass die echte Serie einen ordentlichen Streak hat
    var guard = 0;
    while (longestRun(real) < 4 && guard++ < 50) real = realSeq(N);
    var fake = fakeSeq(N);
    var realFirst = Math.random() < 0.5;

    container.innerHTML = "<p><strong>Eine dieser beiden Münzwurf-Serien ist echt</strong> (40-mal wirklich geworfen), " +
      "die andere hat sich ein Mensch ausgedacht. K = Kopf, Z = Zahl. <strong>Welche ist die echte?</strong> Klick sie an.</p>";

    var seqA = el("div", "flip-seq", realFirst ? real : fake);
    var seqB = el("div", "flip-seq", realFirst ? fake : real);
    container.appendChild(el("div", "", "<strong>Serie A:</strong>"));
    container.appendChild(seqA);
    container.appendChild(el("div", "", "<strong>Serie B:</strong>"));
    container.appendChild(seqB);
    var fb = el("div", "");
    container.appendChild(fb);

    function choose(pickedReal, elPicked) {
      seqA.onclick = seqB.onclick = null;
      elPicked.classList.add("chosen");
      ctx.setData("st_correct", pickedReal);
      fb.innerHTML = "<div class='mod-feedback " + (pickedReal ? "good" : "info") + "'>" +
        (pickedReal ? "<strong>Richtig!</strong> " : "<strong>Daneben – wie die meisten!</strong> ") +
        "Die echte Serie ist <strong>Serie " + (realFirst ? "A" : "B") + "</strong>. " +
        "Ihr längster Lauf: <strong>" + longestRun(real) + "× dieselbe Seite hintereinander</strong> – " +
        "die ausgedachte schafft nur " + longestRun(fake) + ". " +
        "Menschen vermeiden lange Läufe, weil sie sich „nicht zufällig anfühlen“. Echter Zufall klumpt.<br><br>" +
        "<strong>Teil 2:</strong> Jetzt du: Tipp unten 30 „zufällige“ Münzwürfe – ich sage dir dann, ob ein Mensch am Werk war.</div>";
      part2();
      reveal(ctx);
    }
    seqA.onclick = function () { choose(realFirst, seqA); };
    seqB.onclick = function () { choose(!realFirst, seqB); };

    function part2() {
      var my = "";
      var disp = el("div", "kz-display");
      var btns = el("div", "kz-btns");
      var bK = el("button", "btn ghost", "K");
      var bZ = el("button", "btn ghost", "Z");
      var counter = el("div", "gauge-label", "0 / 30");
      counter.style.textAlign = "center";
      btns.appendChild(bK); btns.appendChild(bZ);
      container.appendChild(disp);
      container.appendChild(btns);
      container.appendChild(counter);
      var fb2 = el("div", "");
      container.appendChild(fb2);

      function tap(c) {
        if (my.length >= 30) return;
        my += c;
        disp.textContent = my;
        counter.textContent = my.length + " / 30";
        if (my.length === 30) analyze();
      }
      bK.onclick = function () { tap("K"); };
      bZ.onclick = function () { tap("Z"); };

      function analyze() {
        var lr = longestRun(my);
        var ar = Math.round(altRate(my) * 100);
        var humanScore = (lr <= 3 ? 1 : 0) + (ar > 58 ? 1 : 0);
        var verdict;
        if (humanScore === 2) verdict = "<strong>Eindeutig ein Mensch.</strong> Längster Lauf nur " + lr +
          ", Wechselrate " + ar + " % (Zufall: ~50 %). Du hast Klumpen vermieden – genau wie fast alle.";
        else if (humanScore === 1) verdict = "<strong>Fast wie echter Zufall</strong> – aber ein Anzeichen bleibt: " +
          "Längster Lauf " + lr + ", Wechselrate " + ar + " %. Bei 30 echten Würfen wäre ein Lauf von 4–5 völlig normal.";
        else verdict = "<strong>Respekt – das könnte echter Zufall sein!</strong> Längster Lauf " + lr +
          ", Wechselrate " + ar + " %. Entweder hast du heimlich gewürfelt, oder Tag 19 hat gewirkt.";
        fb2.innerHTML = "<div class='mod-feedback good'>" + verdict + "</div>";
      }
    }

    if (ctx.getData("st_correct") !== undefined) reveal(ctx);
  };

  /* ---------------------------------------------------------
     Tag 20: Schlagzeilen-Check
     --------------------------------------------------------- */
  M.headline_check = function (container, ctx) {
    var HS = [
      { h: "„Studie: Schokolade essen macht schlank“",
        q: "Was ist hier die wichtigste kritische Frage?",
        opts: ["Welche Schokoladensorte wurde getestet?",
               "Wie viele andere Lebensmittel wurden mitgetestet – und nicht berichtet?",
               "Waren die Teilnehmer vorher dick?"],
        correct: 1,
        e: "Der p-Hacking-Verdacht von Tag 16: Wer 40 Lebensmittel testet, findet zufällig eines, das „signifikant“ mit Gewicht korreliert. Genau so entstand 2015 eine echte (absichtliche) Fake-Studie, die weltweit gedruckt wurde." },
      { h: "„Zahl der Haiangriffe hat sich verdoppelt!“",
        q: "Was fehlt hier am dringendsten?",
        opts: ["Die Basisrate: verdoppelt – von wie viel auf wie viel?",
               "Der Ort der Angriffe",
               "Die Hai-Art"],
        correct: 0,
        e: "Von 3 auf 6 weltweit? Relative Zahlen ohne Basisrate sind die häufigste Zahlen-Misdirection. „Verdoppelt“ klingt dramatisch, „3 mehr“ nicht." },
      { h: "„Experte warnt: Neue Technologie könnte gefährlich werden“",
        q: "Woran erkennst du, ob die Warnung prüfbar ist?",
        opts: ["Am Titel des Experten",
               "Daran, ob gesagt wird, welche Beobachtung die Warnung widerlegen würde",
               "An der Zahl der zitierten Studien"],
        correct: 1,
        e: "„Könnte gefährlich werden“ ist unfalsifizierbar – es bleibt wahr, egal was passiert. Tag 15: Ohne angebbares Widerlegungskriterium ist es keine prüfbare Aussage, sondern eine Stimmung." },
      { h: "„Erfolgs-CEO verrät: Ich stehe jeden Tag um 4 Uhr auf“",
        q: "Welche Gruppe fehlt in dieser Geschichte?",
        opts: ["Die CEOs, die ausschlafen",
               "Die vielen Frühaufsteher, die KEINE erfolgreichen CEOs wurden",
               "Die Mitarbeiter des CEOs"],
        correct: 1,
        e: "Survivorship Bias: Wir sehen nur die Gewinner-Geschichten. Millionen Menschen stehen um 4 Uhr auf und werden nie CEO – über sie schreibt niemand. Der „Treffer“ ohne die Fehlversuche, schon wieder." },
      { h: "„Umfrage: 80 % sind gegen die neue Regelung“",
        q: "Was musst du wissen, bevor du diese Zahl ernst nimmst?",
        opts: ["Wer gefragt wurde und wie die Frage formuliert war",
               "Ob es eine Online-Umfrage war",
               "Wie viele Menschen teilgenommen haben"],
        correct: 0,
        e: "Alle drei sind relevant – aber entscheidend ist die Stichprobe und die Formulierung: „Sind Sie gegen die ungerechte neue Regelung?“ auf einer Protestseite liefert zuverlässig 80 %. Frag immer: Wer fragt wen, und wie?" }
    ];

    var idx = 0, score = 0;
    var doneBefore = ctx.getData("hc_score");

    function renderQ() {
      container.innerHTML = "";
      if (idx >= HS.length) { finish(); return; }
      var item = HS[idx];
      container.appendChild(el("div", "hook", item.h));
      container.appendChild(el("div", "quiz-q", (idx + 1) + " von " + HS.length + ": " + item.q));
      item.opts.forEach(function (opt, i) {
        var b = el("button", "quiz-opt", opt);
        b.onclick = function () {
          if (container.dataset.locked === "1") return;
          container.dataset.locked = "1";
          if (i === item.correct) { b.classList.add("correct"); score++; }
          else {
            b.classList.add("wrong");
            container.querySelectorAll(".quiz-opt")[item.correct].classList.add("correct");
          }
          container.appendChild(el("div", "mod-feedback info", item.e));
          var next = el("button", "btn", idx + 1 < HS.length ? "Nächste Schlagzeile" : "Auswertung");
          next.style.marginTop = "12px";
          next.onclick = function () { container.dataset.locked = "0"; idx++; renderQ(); };
          container.appendChild(next);
        };
        container.appendChild(b);
      });
    }

    function finish() {
      ctx.setData("hc_score", score);
      container.innerHTML = "";
      container.appendChild(el("div", "mod-feedback good",
        "<strong>" + score + " von " + HS.length + ".</strong> Die Werkzeuge der Woche – Basisraten, " +
        "verschwiegene Fehlversuche, Falsifizierbarkeit, Survivorship – reichen für 90 % aller zweifelhaften Schlagzeilen."));
      reveal(ctx);
    }

    if (doneBefore !== undefined) {
      container.innerHTML = "<div class='mod-feedback good'>Beim letzten Mal: <strong>" + doneBefore +
        " von " + HS.length + "</strong>.</div>";
      var again = el("button", "btn ghost small", "Nochmal durchgehen");
      again.onclick = function () { idx = 0; score = 0; renderQ(); };
      container.appendChild(again);
      reveal(ctx);
    } else renderQ();
  };

  /* ---------------------------------------------------------
     Tag 22: Noise-Selbsttest (Vergleich mit Tag 12)
     --------------------------------------------------------- */
  M.noise_retest = function (container, ctx) {
    var q1 = ctx.getGlobal("noise_q1");

    function askSlider(title, cb, preset) {
      container.appendChild(el("p", "cards-question", title));
      var wrap = el("div", "slider-wrap");
      var val = el("div", "slider-val", preset !== undefined ? preset : "50");
      var slider = el("input");
      slider.type = "range"; slider.min = 0; slider.max = 100; slider.value = preset !== undefined ? preset : 50;
      slider.oninput = function () { val.textContent = slider.value; };
      wrap.appendChild(val); wrap.appendChild(slider);
      container.appendChild(wrap);
      var btn = el("button", "btn", "Antworten");
      btn.style.display = "block"; btn.style.margin = "0 auto";
      btn.onclick = function () { cb(parseInt(slider.value, 10)); };
      container.appendChild(btn);
    }

    function compare(v1, v2, note) {
      container.innerHTML = "";
      var diff = Math.abs(v1 - v2);
      var grid = el("div", "stat-grid");
      grid.innerHTML =
        "<div class='stat-box'><div class='num'>" + v1 + "</div><div class='lbl'>deine Antwort " + (note || "an Tag 12") + "</div></div>" +
        "<div class='stat-box'><div class='num'>" + v2 + "</div><div class='lbl'>deine Antwort heute</div></div>" +
        "<div class='stat-box gold'><div class='num'>" + diff + "</div><div class='lbl'>Punkte Unterschied</div></div>";
      container.appendChild(grid);
      var msg;
      if (diff === 0) msg = "<strong>Exakt gleich – beeindruckend selten.</strong> Die meisten Menschen weichen bei identischen Fragen um 5–15 Punkte von sich selbst ab.";
      else if (diff <= 5) msg = "<strong>Nur " + diff + " Punkte Abweichung</strong> – sehr konsistent. Trotzdem: Es war <em>dieselbe Frage</em>, und du bist <em>dieselbe Person</em>.";
      else msg = "<strong>" + diff + " Punkte Unterschied – bei identischer Frage, ohne neue Fakten.</strong> Das ist Noise: dieselbe Person urteilt zu verschiedenen Zeitpunkten verschieden. Stell dir das bei Richtern, Ärzten oder Prüfern vor – dort ist es gemessen worden, mit genau diesem Befund.";
      container.appendChild(el("div", "mod-feedback good", msg));
      ctx.setData("nr_done", true);
      reveal(ctx);
    }

    container.innerHTML = "";
    if (ctx.getData("nr_done")) {
      container.innerHTML = "<div class='mod-feedback good'>Den Noise-Vergleich hast du schon gemacht. " +
        "Kleines Extra: Stell dir dieselbe wichtige Frage nochmal nächste Woche – und notiere die Abweichung.</div>";
      reveal(ctx);
      return;
    }

    if (q1 !== undefined) {
      container.appendChild(el("p", "", "An Tag 12 hast du eine Frage beantwortet. Hier kommt sie noch einmal – " +
        "<strong>ohne nachzuschauen</strong>, einfach wieder aus dem Bauch:"));
      askSlider("„Die meisten Menschen sind im Grunde ehrlich.“ – Wie sehr stimmst du zu? (0–100)", function (v2) {
        compare(q1, v2);
      });
    } else {
      container.appendChild(el("p", "", "<em>Hinweis: Du hast die Vergleichsfrage von Tag 12 übersprungen – " +
        "wir machen den Test in Kurzform: zweimal dieselbe Frage, mit einer kleinen Ablenkung dazwischen.</em>"));
      askSlider("„Die meisten Menschen sind im Grunde ehrlich.“ – Wie sehr stimmst du zu? (0–100)", function (v1) {
        container.innerHTML = "<p class='cards-question'>Kurze Ablenkung: Zähle rückwärts von 50 in 7er-Schritten … 50, 43, …</p>";
        var btn = el("button", "btn ghost", "Fertig – weiter");
        btn.style.display = "block"; btn.style.margin = "0 auto";
        btn.onclick = function () {
          container.innerHTML = "";
          askSlider("Noch einmal, ohne zurückzudenken: „Die meisten Menschen sind im Grunde ehrlich.“ (0–100)", function (v2) {
            compare(v1, v2, "vor 1 Minute");
          });
        };
        container.appendChild(btn);
      });
    }
  };

  /* ---------------------------------------------------------
     Tag 23: Misdirection im Werbetext markieren
     --------------------------------------------------------- */
  M.misdirection_text = function (container, ctx) {
    var PARTS = [
      { t: "NUR HEUTE: ", hot: "Zeitdruck – „nur heute“ soll das Nachdenken verhindern. Morgen gilt das Angebot erfahrungsgemäß auch." },
      { t: "Das FitPro-Armband, " },
      { t: "von führenden Experten entwickelt", hot: "Leere Autorität: Welche Experten? Führend worin? Nicht nachprüfbar – klingt nur so." },
      { t: ", jetzt statt " },
      { t: "499 €", hot: "Der Anker (Tag 12!): Der durchgestrichene Fantasiepreis lässt 199 € billig wirken – egal, was das Produkt wert ist." },
      { t: " nur 199 €! " },
      { t: "9 von 10 Kunden empfehlen es weiter.", hot: "Selektive Statistik: Welche Kunden wurden gefragt – alle oder die im Treueprogramm? Wie war die Frage formuliert?" },
      { t: " Es unterstützt nachweislich Ihr Wohlbefinden. " },
      { t: "Nur noch 3 Stück auf Lager!", hot: "Künstliche Knappheit: Der Lagerbestand zählt seit Wochen „nur noch 3“. Knappheit erzeugt Kaufdruck." },
      { t: " Bestellen Sie " },
      { t: "in den nächsten 15 Minuten", hot: "Countdown-Trick: Der Timer beginnt bei jedem Seitenbesuch neu. Wo Eile erzeugt wird, wird etwas versteckt." },
      { t: " und sparen Sie zusätzlich 10 %." }
    ];

    container.innerHTML = "<p><strong>Markiere alle Stellen, an denen dieser Werbetext dich lenkt</strong> " +
      "(anklicken zum Markieren, nochmal klicken zum Entfernen). Dann löse auf.</p>";

    var textBox = el("div", "md-text");
    var spans = [];
    PARTS.forEach(function (p) {
      var sp = el("span", "md-mark", esc(p.t));
      sp.dataset.hot = p.hot ? "1" : "";
      sp.onclick = function () {
        if (container.dataset.resolved) return;
        sp.classList.toggle("marked");
      };
      spans.push({ el: sp, part: p });
      textBox.appendChild(sp);
    });
    container.appendChild(textBox);

    var btn = el("button", "btn gold", "Auflösen");
    container.appendChild(btn);
    var fb = el("div", "");
    container.appendChild(fb);

    btn.onclick = function () {
      container.dataset.resolved = "1";
      btn.disabled = true;
      var hits = 0, misses = 0, false_ = 0;
      var expl = "";
      spans.forEach(function (s) {
        var marked = s.el.classList.contains("marked");
        if (s.part.hot) {
          if (marked) { s.el.classList.remove("marked"); s.el.classList.add("hit"); hits++; }
          else { s.el.classList.add("miss-shown"); misses++; }
          expl += "<li><strong>„" + esc(s.part.t.trim()) + "“</strong> – " + s.part.hot + "</li>";
        } else if (marked) {
          false_++;
          s.el.classList.remove("marked");
        }
      });
      ctx.setData("md_hits", hits);
      fb.innerHTML = "<div class='mod-feedback good'><strong>" + hits + " von 5 Techniken gefunden</strong>" +
        (false_ ? " (" + false_ + " harmlose Stelle(n) markiert – Übervorsicht ist okay)" : "") + ".<ul class='mod-steps'>" +
        expl + "</ul>Hughes' Gegenmittel für alle fünf: <em>ask more questions.</em></div>";
      reveal(ctx);
    };

    if (ctx.getData("md_hits") !== undefined) reveal(ctx);
  };

  /* ---------------------------------------------------------
     Tag 24: Kreativität unter Constraints
     --------------------------------------------------------- */
  M.constraint_creative = function (container, ctx) {
    var saved = ctx.getData("cc_data") || {};

    container.innerHTML = "<p><strong>Runde 1 – völlig frei:</strong> Wofür kann man eine Büroklammer alles verwenden? " +
      "Schreib 90 Sekunden lang – <em>eine Idee pro Zeile</em>.</p>";

    var ta1 = el("textarea", "exercise-ta");
    ta1.value = saved.free || "";
    container.appendChild(ta1);
    var btn1 = el("button", "btn", "Runde 1 abschließen");
    container.appendChild(btn1);
    var part2 = el("div", "");
    container.appendChild(part2);

    function countIdeas(v) {
      return v.split("\n").map(function (s) { return s.trim(); }).filter(Boolean).length;
    }

    btn1.onclick = function () {
      saved.free = ta1.value;
      ctx.setData("cc_data", saved);
      btn1.disabled = true;
      ta1.disabled = true;
      renderPart2();
    };

    function renderPart2() {
      part2.innerHTML = "<p style='margin-top:18px'><strong>Runde 2 – mit Begrenzung:</strong> Nochmal 90 Sekunden. " +
        "Aber jetzt zählen nur Verwendungen, <strong>bei denen die Büroklammer verbogen werden muss</strong>.</p>";
      var ta2 = el("textarea", "exercise-ta");
      ta2.value = saved.constrained || "";
      part2.appendChild(ta2);
      var btn2 = el("button", "btn gold", "Runde 2 abschließen & vergleichen");
      part2.appendChild(btn2);
      var fb = el("div", "");
      part2.appendChild(fb);

      btn2.onclick = function () {
        saved.constrained = ta2.value;
        ctx.setData("cc_data", saved);
        var n1 = countIdeas(saved.free), n2 = countIdeas(saved.constrained);
        var grid = "<div class='stat-grid'>" +
          "<div class='stat-box'><div class='num'>" + n1 + "</div><div class='lbl'>Ideen frei</div></div>" +
          "<div class='stat-box'><div class='num'>" + n2 + "</div><div class='lbl'>Ideen mit Constraint</div></div></div>";
        var msg = (n2 >= n1)
          ? "<strong>Mehr (oder gleich viele) Ideen MIT Einschränkung</strong> – das klassische Ergebnis. Die Begrenzung gibt der Suche eine Richtung; völlige Freiheit lässt sie im Nebel stochern."
          : "Diesmal war die freie Runde ergiebiger – schau aber auf die <em>Qualität</em>: Sind die Constraint-Ideen origineller? Meist sind es die ungewöhnlicheren, weil die naheliegenden ausgeschlossen waren.";
        fb.innerHTML = grid + "<div class='mod-feedback good'>" + msg + "</div>";
        reveal(ctx);
      };
    }

    if (saved.free) { btn1.disabled = true; ta1.disabled = true; renderPart2(); }
    if (saved.constrained) reveal(ctx);
  };

  /* ---------------------------------------------------------
     Tag 25: Zaubersprüche – der Umformulierer
     --------------------------------------------------------- */
  M.reframe = function (container, ctx) {
    var ITEMS = [
      { s: "„Das kann ich nicht.“",
        sug: "„Das kann ich <strong>noch</strong> nicht – was wäre der kleinste erste Schritt?“ (Ein Wort, und aus einer Mauer wird ein Weg.)" },
      { s: "„Das ist halt so.“",
        sug: "„<strong>Wie kann das sein?</strong> Und war das eigentlich schon immer so?“ (Die Zauberer-Frage öffnet, was das Urteil verschließt.)" },
      { s: "„Ich bin schlecht in Mathe.“",
        sug: "„Ich habe Mathe bisher auf eine Art gelernt, die für mich nicht funktioniert hat.“ (Aus einer Eigenschaft wird eine änderbare Methode.)" },
      { s: "„Das ist doch Quatsch.“",
        sug: "„<strong>Was müsste wahr sein</strong>, damit das Sinn ergibt?“ (Der 2-4-6-Reflex: erst verstehen wollen, dann urteilen.)" }
    ];
    var saved = ctx.getData("rf_data") || {};

    container.innerHTML = "<p><strong>Übersetze jeden Satz in eine offene Formulierung.</strong> " +
      "Schreib deine Version – danach kannst du dir einen Impuls anzeigen lassen.</p>";

    var doneCount = 0;
    ITEMS.forEach(function (item, i) {
      var row = el("div", "sort-item");
      row.appendChild(el("div", "stmt", item.s));
      var ta = el("textarea", "exercise-ta");
      ta.style.minHeight = "48px";
      ta.placeholder = "Deine offene Version …";
      ta.value = saved[i] || "";
      ta.addEventListener("input", function () {
        saved[i] = ta.value;
        ctx.setData("rf_data", saved);
      });
      row.appendChild(ta);
      var btn = el("button", "btn ghost small", "Impuls zeigen");
      btn.style.marginTop = "6px";
      var sug = el("div", "suggestion-box");
      sug.style.display = "none";
      sug.innerHTML = item.sug;
      btn.onclick = function () {
        sug.style.display = "block";
        btn.disabled = true;
        doneCount++;
        if (doneCount >= ITEMS.length) reveal(ctx);
      };
      row.appendChild(btn);
      row.appendChild(sug);
      container.appendChild(row);
    });

    var doneBtn = el("button", "btn gold", "Fertig – weiter zum Verstehen");
    doneBtn.onclick = function () { reveal(ctx); doneBtn.disabled = true; };
    container.appendChild(doneBtn);
  };

  /* ---------------------------------------------------------
     Tag 26: Perspektivwechsel
     --------------------------------------------------------- */
  M.perspective = function (container, ctx) {
    var saved = ctx.getData("pv_data") || {};

    container.innerHTML = "";
    var steps = [
      { key: "opinion", label: "<strong>Schritt 1:</strong> Notiere eine Meinung, bei der du dir sehr sicher bist " +
        "(politisch, gesellschaftlich, beruflich – such dir eine mit Gegenwind aus):", ph: "Meine feste Überzeugung …" },
      { key: "steelman", label: "<strong>Schritt 2 – die schwerste Übung des Kurses:</strong> " +
        "Was müsste wahr sein, damit die <em>Gegenseite</em> recht hat? Schreib mindestens zwei Punkte – " +
        "so stark formuliert, dass ein Andersdenkender sagen würde: „Ja, genau das meine ich.“", ph: "Die Gegenseite hätte recht, wenn …" },
      { key: "question", label: "<strong>Schritt 3:</strong> Formuliere eine Frage, die du einem Andersdenkenden " +
        "stellen könntest – aus ehrlicher Neugier, nicht als Falle:", ph: "Was ich wirklich gern verstehen würde …" }
    ];

    var idx = 0;
    var wrap = el("div", "");
    container.appendChild(wrap);

    function renderStep() {
      if (idx >= steps.length) { finish(); return; }
      var s = steps[idx];
      var block = el("div", "");
      block.appendChild(el("p", "", s.label));
      var ta = el("textarea", "exercise-ta");
      ta.placeholder = s.ph;
      ta.value = saved[s.key] || "";
      block.appendChild(ta);
      var btn = el("button", "btn", idx < steps.length - 1 ? "Weiter" : "Abschließen");
      btn.onclick = function () {
        if (!ta.value.trim()) return;
        saved[s.key] = ta.value;
        ctx.setData("pv_data", saved);
        ta.disabled = true; btn.disabled = true;
        idx++;
        renderStep();
      };
      block.appendChild(btn);
      wrap.appendChild(block);
    }

    function finish() {
      wrap.appendChild(el("div", "mod-feedback good",
        "<strong>Das war der 2-4-6-Test, angewendet auf Menschen.</strong> Du hast gerade das getan, " +
        "was in polarisierten Debatten fast nie passiert: die stärkste Version der Gegenseite gebaut, " +
        "statt der schwächsten. Deine Notizen bleiben privat – aber die Frage aus Schritt 3 " +
        "darfst du diese Woche wirklich stellen."));
      reveal(ctx);
    }

    if (saved.question) {
      steps.forEach(function (s) {
        wrap.appendChild(el("p", "", s.label));
        wrap.appendChild(el("div", "mod-feedback", esc(saved[s.key] || "")));
      });
      finish();
    } else renderStep();
  };

})();
