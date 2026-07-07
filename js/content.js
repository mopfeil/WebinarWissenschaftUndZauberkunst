/* v0.2 ========================================================
   Staunen lernen – Kursinhalte
   Struktur: pro Tag { day, week, title, hook, revealAfter?, erleben,
   verstehen, mitnehmen, journal, videoSlot }
   erleben: { type: 'module'|'text', module?, intro?, quiz?, text? }
   revealAfter: true → Verstehen/Mitnehmen erscheinen erst,
   wenn das Erleben-Modul abgeschlossen ist (ctx.reveal()).
   ============================================================ */

window.WUZ_CONTENT = {

  weeks: [
    { nr: 1, title: "Staunen als Superkraft",
      theme: "Was Staunen ist und warum es der Anfang allen Verstehens ist." },
    { nr: 2, title: "Die Tricks deines Gehirns",
      theme: "Biases und Illusionen am eigenen Denken erleben." },
    { nr: 3, title: "Denken wie ein Forscher",
      theme: "Die wissenschaftliche Methode als Antwort auf Woche 2." },
    { nr: 4, title: "Klarer entscheiden, Staunen behalten",
      theme: "Transfer in Alltag, Beruf und Gesellschaft." }
  ],

  days: [

    /* ================= WOCHE 1 ================= */

    {
      day: 1, week: 1,
      title: "Der Moment des Wunderns",
      hook: "Gleich passiert etwas mit deinen Händen, das du nicht entschieden hast.",
      revealAfter: true,
      erleben: {
        type: "module", module: "magnetic_fingers",
        intro: "Du brauchst nichts außer deinen beiden Händen. Folge den Schritten – am besten im Sitzen, in Ruhe."
      },
      verstehen:
        "<p>Was ist da gerade passiert? Deine Finger haben sich bewegt – ohne dass du es entschieden hast. " +
        "Ein Zauberer würde jetzt verbeugen. Ein Wissenschaftler würde fragen: <em>Wie kann das sein?</em></p>" +
        "<p>Genau diese Frage ist der Kern dieses Kurses. Wir lösen das Rätsel bewusst <strong>noch nicht</strong> auf. " +
        "Merk dir das Gefühl von eben: diese Mischung aus Verblüffung und Neugier. Das ist Staunen – " +
        "und die Forschung zeigt: In diesem Zustand lernt dein Gehirn am besten. In den nächsten 28 Tagen " +
        "wirst du dieses Gefühl oft haben. Und Stück für Stück verstehen, was es mit dir macht.</p>",
      mitnehmen: "Staunen beginnt, wo Erklärungen noch fehlen.",
      journal: "Wann hast du zum letzten Mal so richtig gestaunt – und worüber?",
      videoSlot: false
    },

    {
      day: 2, week: 1,
      title: "Zauberer und Wissenschaftler – ein altes Geschwisterpaar",
      hook: "Einer dieser Sätze stammt von einem Zauberer, einer von einem Nobelpreisträger. Erkennst du, welcher?",
      erleben: {
        type: "module", module: "quiz",
        intro: "Wer hat's gesagt – Zauberer oder Wissenschaftler? Ordne die Aussagen zu.",
        quiz: [
          { q: "„Das Publikum sieht alles – und erklärt sich trotzdem das Falsche.“",
            opts: ["Zauberer", "Wissenschaftler"], correct: 0,
            expl: "Ein Zauberer – aber Wahrnehmungsforscher sagen fast wortgleich dasselbe über unser Gehirn." },
          { q: "„Der erste Grundsatz lautet: Du darfst dich nicht selbst täuschen – und du bist die Person, die du am leichtesten täuschen kannst.“",
            opts: ["Zauberer", "Wissenschaftler"], correct: 1,
            expl: "Richard Feynman, Physik-Nobelpreisträger. Es könnte genauso das Motto jedes Zauberkünstlers sein." },
          { q: "„Ich zeige dir nur, was du erwartest – den Rest erledigt dein Kopf.“",
            opts: ["Zauberer", "Wissenschaftler"], correct: 0,
            expl: "Zauberkunst nutzt gezielt, dass unser Gehirn Erwartungen sieht statt Realität – morgen mehr dazu." },
          { q: "„Die schönste Erfahrung, die wir machen können, ist das Geheimnisvolle.“",
            opts: ["Zauberer", "Wissenschaftler"], correct: 1,
            expl: "Albert Einstein. Staunen war für ihn die Quelle aller echten Wissenschaft und Kunst." }
        ]
      },
      verstehen:
        "<p>Wissenschaft und Zauberkunst wirken wie Gegensätze – die eine sucht Wahrheit, die andere täuscht. " +
        "Aber beide stellen dieselbe Frage: <em>Wie kann das sein?</em> Beide erforschen seit Jahrhunderten, " +
        "wie Wahrnehmung und Überzeugung entstehen. Der Zauberer nutzt die Lücken unseres Denkens, " +
        "der Wissenschaftler versucht, sie zu schließen.</p>" +
        "<p>Deshalb ist ein guter Zaubertrick das perfekte Labor: Er zeigt dir in 30 Sekunden, " +
        "wo dein Denken Abkürzungen nimmt – ehrlicher als jedes Lehrbuch.</p>",
      mitnehmen: "Wer verstehen will, wie Denken funktioniert, sollte dorthin schauen, wo es ausgetrickst wird.",
      journal: "Was war der beste Zaubertrick, den du je gesehen hast? Wie hat er sich angefühlt?",
      videoSlot: false
    },

    {
      day: 3, week: 1,
      title: "Die wachsende Hand",
      hook: "Heute lässt du eine deiner Hände wachsen. Wirklich.",
      erleben: {
        type: "text",
        text:
          "<p><strong>So geht's (2 Minuten):</strong></p>" +
          "<ol class='mod-steps'>" +
          "<li><strong>Nullmessung:</strong> Lege beide Hände flach aneinander (wie beim Beten), die Handgelenksfalten exakt aufeinander. Schau: Deine Mittelfinger sind exakt gleich lang.</li>" +
          "<li><strong>Intervention:</strong> Nimm eine Hand ab und lege sie vor dich auf den Tisch. Schau sie 30–60 Sekunden intensiv an und stell dir vor, wie die Finger wachsen: wie sich die Gelenke ganz leicht dehnen, wie Knochen und Gewebe länger werden. Spür das leichte Kribbeln.</li>" +
          "<li><strong>Messung:</strong> Lege die Hände wieder Falte auf Falte aneinander. Bei etwa 9 von 10 Menschen ist der Mittelfinger der „behandelten“ Hand jetzt deutlich länger – bis zu einem halben Zentimeter.</li>" +
          "</ol>"
      },
      verstehen:
        "<p>Keine Sorge: Deine Hand ist nicht wirklich gewachsen. Durch die intensive Konzentration hat sich " +
        "die Muskulatur deiner Handfläche entspannt – die Hand streckt sich aus ihrer natürlichen Grundspannung.</p>" +
        "<p>Das Spannende: Ausgelöst wurde dieser <em>körperliche</em> Prozess durch einen <em>Gedanken</em> " +
        "(„Wachse!“). Genau so funktioniert der Placebo-Effekt – eine Vorstellung setzt reale " +
        "Körperprozesse in Gang. Du musstest es niemandem glauben: Du hast es an dir selbst gesehen.</p>",
      mitnehmen: "Wenn Konzentration auf deine Hand sie messbar verändert – was bewirkt dann Konzentration auf eine schwierige Aufgabe in deinem Gehirn?",
      journal: "Hat es bei dir funktioniert? Was hast du gedacht, als du den Unterschied gesehen hast?",
      videoSlot: true
    },

    {
      day: 4, week: 1,
      title: "Dein Gehirn ist eine Vorhersagemaschine",
      hook: "Du siehst nicht die Welt. Du siehst, was dein Gehirn über die Welt vermutet.",
      revealAfter: true,
      erleben: {
        type: "module", module: "contrast_illusion",
        intro: "Schau dir die beiden grauen Quadrate an – eines auf dunklem, eines auf hellem Grund."
      },
      verstehen:
        "<p>Dein Gehirn bekommt keine fertigen Bilder geliefert – es <em>konstruiert</em> sie. Aus unvollständigen " +
        "Sinnesdaten und jeder Menge Erfahrung baut es blitzschnell eine Vorhersage: So ist die Welt wahrscheinlich. " +
        "Auf dunklem Grund „muss“ ein Quadrat heller sein, um gleich auszusehen – also rechnet dein Gehirn das " +
        "einfach ein, ungefragt. Meistens liegt es damit richtig. Illusionen sind die seltenen Momente, in denen " +
        "wir die Vorhersagemaschine bei der Arbeit erwischen.</p>" +
        "<p>Das erklärt auch die magnetischen Finger von Tag 1: Die lebhafte Vorstellung der Magnetkraft war " +
        "eine Vorhersage – und dein Körper hat begonnen, sie auszuführen.</p>",
      mitnehmen: "Wahrnehmung ist keine Kamera – sie ist eine Vermutung.",
      journal: "Wo hast du dich in letzter Zeit „verschaut“ oder „verhört“? Was hat dein Gehirn da vorhergesagt?",
      morgen: "<strong>Drei gleiche kleine Schachteln</strong> (Streichholzschachteln sind perfekt – es gehen auch " +
        "Teebeutel-Schachteln o. Ä.), <strong>etwas Schweres</strong>, das in eine davon passt (Münzen, Schrauben, " +
        "kleine Steine – zusammen ca. 50 g), und ein <strong>Gummiband</strong>. Morgen bastelst du dir eine Illusion.",
      videoSlot: false
    },

    {
      day: 5, week: 1,
      title: "Erwartung formt Realität",
      hook: "Drei Schachteln. Und die leichteste fühlt sich am schwersten an.",
      revealAfter: true,
      erleben: {
        type: "module", module: "charpentier",
        intro: "Heute wird gebastelt: Du baust dir die Charpentier-Illusion selbst – und erlebst sie mit deinen eigenen Händen. Du brauchst die drei Schachteln, das Gewicht und das Gummiband von gestern."
      },
      verstehen:
        "<p>Die Charpentier-Illusion zeigt: Wie schwer sich etwas <em>anfühlt</em>, hängt davon ab, was dein Gehirn " +
        "<em>erwartet</em> hat. Hebst du eine einzelne Schachtel und erwartest ein Drittel des Gewichts, bekommst aber " +
        "fast alles – dann fühlt sie sich schwerer an als der ganze Stapel. Die enttäuschte Erwartung erzeugt die Illusion.</p>" +
        "<p>Galileo stellte dieselbe Frage an eine tiefsitzende Erwartung: Fällt eine schwere Kugel schneller als eine " +
        "leichte? Fast jeder Bauch sagt ja. Im Vakuum: exakt gleich schnell.</p>",
      mitnehmen: "Prüfe nicht nur, was du wahrnimmst – prüfe, was du erwartet hast.",
      journal: "Welche Erwartung von dir wurde zuletzt so richtig enttäuscht – und was hast du daraus gelernt?",
      videoSlot: true
    },

    {
      day: 6, week: 1,
      title: "Die Lücke, die neugierig macht",
      hook: "Denk dir eine Karte. Ich finde sie. Versprochen.",
      revealAfter: true,
      erleben: {
        type: "module", module: "cards21",
        intro: "Der berühmte 21-Karten-Trick – diesmal spielt ihn der Computer mit dir."
      },
      verstehen:
        "<p>Du hast alle Informationen gesehen. Jede Karte, jeden Schritt. Und trotzdem kannst du wahrscheinlich " +
        "nicht erklären, wie die App deine Karte gefunden hat. Diese Lücke zwischen <em>Sehen</em> und <em>Verstehen</em> " +
        "hat einen Namen: <strong>Information Gap</strong>. Und sie ist der stärkste bekannte Motor für Neugier.</p>" +
        "<p>Gute Lehrer, gute Bücher und gute Zauberer machen alle dasselbe: Sie reißen genau diese Lücke auf – " +
        "groß genug, um zu kribbeln, klein genug, um schließbar zu wirken. Dann lernt dein Gehirn freiwillig. " +
        "(Und ja: Hinter dem Trick steckt reine Mathematik. Wer mag, kann sie selbst entdecken – " +
        "das Prinzip verrät sich beim vierten oder fünften Durchspielen.)</p>",
      mitnehmen: "Neugier entsteht nicht aus Antworten, sondern aus spürbaren Lücken.",
      journal: "Welche Frage lässt dich gerade nicht los?",
      videoSlot: false
    },

    {
      day: 7, week: 1,
      title: "Rückblick: Deine erste Woche",
      hook: "Sieben Tage, sieben kleine Wunder. Was ist hängen geblieben?",
      erleben: {
        type: "module", module: "quiz",
        intro: "Das Wochen-Quiz – fünf Fragen, kein Druck. Es geht ums Erinnern, nicht ums Benoten.",
        quiz: [
          { q: "Warum bewegen sich die „magnetischen Finger“ aufeinander zu?",
            opts: ["Durch Magnetfelder der Fingerspitzen", "Weil die Vorstellung einer Bewegung echte Muskelimpulse auslöst", "Durch Ermüdung der Handmuskeln"], correct: 1,
            expl: "Die Auflösung kommt offiziell in Woche 2 – aber ja: Vorstellung erzeugt Bewegung (ideomotorischer Effekt)." },
          { q: "Was zeigt die „wachsende Hand“?",
            opts: ["Hände können durch Konzentration wirklich wachsen", "Ein Gedanke kann einen messbaren Körperprozess auslösen", "Der Trick funktioniert nur bei wenigen Menschen"], correct: 1,
            expl: "Konzentration entspannt die Handmuskulatur – ein Gedanke löst einen realen, messbaren Effekt aus." },
          { q: "Was ist dein Gehirn laut Tag 4 vor allem?",
            opts: ["Eine Kamera", "Ein Speicher", "Eine Vorhersagemaschine"], correct: 2,
            expl: "Es konstruiert Wahrnehmung aus Vorhersagen – Illusionen machen das sichtbar." },
          { q: "Warum fühlt sich die einzelne Streichholzschachtel schwerer an als alle drei zusammen?",
            opts: ["Weil sie wirklich schwerer ist", "Weil die enttäuschte Erwartung die Wahrnehmung verzerrt", "Weil Muskeln beim zweiten Heben müde sind"], correct: 1,
            expl: "Erwartung formt Wahrnehmung – die Charpentier-Illusion." },
          { q: "Was erzeugt laut Information-Gap-Theorie Neugier?",
            opts: ["Vollständige Erklärungen", "Eine spürbare Lücke zwischen Sehen und Verstehen", "Belohnungen"], correct: 1,
            expl: "Die Lücke macht neugierig – deshalb beginnt jede Einheit hier mit Erleben statt mit Erklärung." }
        ]
      },
      verstehen:
        "<p>Im Buch erzählt Mara, eine Studentin, von dem Tag, an dem Lernen sich zum ersten Mal wie Spielen " +
        "anfühlte: <em>„Diese Versunkenheit, von der andere immer redeten und die ich für eine Lüge gehalten hatte – " +
        "sie war plötzlich da, in mir, über einem Becherglas.“</em></p>" +
        "<p>Das ist das Ziel dieses Kurses: nicht mehr Wissen anhäufen, sondern diesen Zustand wiederfinden. " +
        "Ab heute gehört dazu dein Staun-Tagebuch – eine Frage pro Tag reicht.</p>",
      mitnehmen: "Lernen sollte sich anfühlen wie Spielen. Wenn nicht, fehlt das Staunen.",
      journal: "Wo hast du diese Woche außerhalb des Kurses gestaunt?",
      videoSlot: false
    },

    /* ================= WOCHE 2 ================= */

    {
      day: 8, week: 2,
      title: "Das Zahlenrätsel",
      hook: "2 – 4 – 6. Diese Zahlen folgen einer Regel. Findest du sie? (Fast niemand schafft es.)",
      revealAfter: true,
      erleben: {
        type: "module", module: "wason246",
        intro: "Ich habe mir eine Regel ausgedacht, der die Zahlenfolge 2–4–6 gehorcht. Teste beliebig viele eigene Dreierfolgen – ich sage dir zu jeder nur JA (passt zur Regel) oder NEIN. Wenn du sicher bist, schreib deine Regel auf."
      },
      verstehen:
        "<p>Und? Bist du dir sicher mit deiner Regel? Gut. Merk dir dieses Gefühl von Sicherheit – " +
        "wir sprechen morgen darüber.</p>" +
        "<p>Nur so viel: Dieses Rätsel stammt aus einem der berühmtesten Experimente der Denkpsychologie " +
        "(Peter Wason, 1960). Es sieht aus wie ein Zahlenspiel. Es ist ein Spiegel.</p>",
      mitnehmen: "Sicherheit ist ein Gefühl – kein Beweis.",
      journal: "Wie sicher bist du dir bei deiner Regel – in Prozent?",
      videoSlot: false
    },

    {
      day: 9, week: 2,
      title: "Warum du nur bestätigst, was du glaubst",
      hook: "Die Auflösung. Und sie wird dir wahrscheinlich nicht gefallen.",
      revealAfter: true,
      erleben: {
        type: "module", module: "wason246_resolution",
        intro: "Schauen wir uns an, wie du gestern getestet hast."
      },
      verstehen:
        "<p>Die Regel war schlicht: <strong>drei aufsteigende Zahlen</strong>. Mehr nicht. Die meisten Menschen " +
        "vermuten „immer plus 2“ oder „gerade Zahlen“ – und testen dann ausschließlich Folgen, " +
        "die zu ihrer Vermutung <em>passen</em>: 8-10-12, 20-22-24, 100-102-104. Lauter JAs. Die Sicherheit wächst. " +
        "Und ist trügerisch.</p>" +
        "<p>Der Fehler hat einen Namen: <strong>Congruence Bias</strong> – wir prüfen unsere Hypothese, indem wir " +
        "Bestätigung suchen, statt zu versuchen, sie zu <em>widerlegen</em>. Ein einziges bewusst „falsches“ " +
        "Tripel (etwa 1-2-3 oder 3-2-1) hätte dich schneller zur Wahrheit gebracht als zehn bestätigende.</p>" +
        "<p>Genau das ist der Kern wissenschaftlichen Denkens: Frag nicht „Was stützt meine Idee?“, " +
        "sondern „Was würde sie kippen?“</p>",
      mitnehmen: "Wenn du sicher bist: Such einen Test, der dich widerlegen könnte.",
      journal: "Bei welcher Überzeugung in deinem Leben hast du noch nie nach Gegenbeweisen gesucht?",
      videoSlot: false
    },

    {
      day: 10, week: 2,
      title: "Du siehst nicht, was du nicht suchst",
      hook: "In dieser Szene verändert sich fortlaufend etwas Großes. Du wirst es lange nicht sehen.",
      revealAfter: true,
      erleben: {
        type: "module", module: "change_blindness",
        intro: "Ein Suchspiel gegen dein eigenes Aufmerksamkeitssystem."
      },
      verstehen:
        "<p>Aufmerksamkeit ist ein Scheinwerfer, kein Flutlicht. Was außerhalb des Kegels liegt, existiert für dein " +
        "Bewusstsein schlicht nicht – auch wenn es direkt vor dir passiert. Der graue „Blink“ zwischen den Bildern " +
        "löscht das Bewegungssignal, das dich sonst sofort hinschauen ließe – dann bleibt nur mühsames Absuchen. " +
        "Zauberer nennen die Kunst, deinen Scheinwerfer zu führen, <strong>Misdirection</strong>. Werbung, " +
        "Schlagzeilen und geschickte Verhandler nutzen exakt dieselbe Technik.</p>",
      mitnehmen: "Frag dich nicht nur, was du siehst – frag dich, wohin gerade dein Scheinwerfer gelenkt wird.",
      journal: "Wer oder was hat heute deine Aufmerksamkeit gelenkt – und war das deine Entscheidung?",
      videoSlot: false
    },

    {
      day: 11, week: 2,
      title: "Wissen schützt nicht vor Fühlen",
      hook: "Du kennst jetzt den Trick von Tag 1. Er wird trotzdem wieder funktionieren.",
      revealAfter: true,
      erleben: {
        type: "module", module: "magnetic_fingers",
        intro: "Jetzt weißt du alles: kein Magnet, sondern der ideomotorische Effekt – die Vorstellung einer Bewegung erzeugt echte Muskelimpulse. Und nun: mach die Übung noch einmal. Mit vollem Wissen."
      },
      verstehen:
        "<p>Die Finger bewegen sich immer noch, oder? Obwohl du den Mechanismus kennst.</p>" +
        "<p>Psychologen unterscheiden <strong>Beliefs</strong> (rationale Überzeugungen) von <strong>Aliefs</strong> " +
        "(gefühlten Überzeugungen). Beliefs lassen sich durch ein gutes Argument in Sekunden ändern. Aliefs nicht – " +
        "sie sitzen im Körper und ändern sich nur durch wiederholte <em>Erfahrung</em>.</p>" +
        "<p>Das erklärt, warum Fakten allein selten jemanden überzeugen – andere nicht, und dich selbst auch nicht. " +
        "Wer echte Veränderung will, muss Erfahrungen schaffen, nicht Argumente stapeln.</p>",
      mitnehmen: "Argumente ändern Meinungen. Erfahrungen ändern Menschen.",
      journal: "Was weißt du rational längst – und fühlst trotzdem anders?",
      videoSlot: false
    },

    {
      day: 12, week: 2,
      title: "Der Anker in deinem Kopf",
      hook: "Eine zufällige Zahl wird gleich deine Antwort verändern. Obwohl du gewarnt bist.",
      revealAfter: true,
      erleben: {
        type: "module", module: "anchor_test",
        intro: "Ein kleines Experiment in drei Schritten. Antworte spontan – genau darum geht es."
      },
      verstehen:
        "<p>Der Ankereffekt: Eine Zahl, die du kurz vor einer Schätzung siehst – selbst eine offensichtlich " +
        "zufällige – zieht deine Antwort messbar in ihre Richtung. Das Verstörende am Original-Experiment: " +
        "Die Teilnehmer <em>sahen</em>, dass die Zahl vom Glücksrad kam. Es half nichts.</p>" +
        "<p>Preisverhandlungen, Rabattschilder („statt 499 €“), „unverbindliche Preisempfehlungen“, " +
        "die erste Zahl in einer Gehaltsverhandlung: alles Anker. Sie wirken auch, wenn man sie kennt – " +
        "Alief schlägt Belief, schon wieder.</p>",
      mitnehmen: "Die erste Zahl im Raum gewinnt – wenn du sie nicht bewusst hinterfragst.",
      journal: "Wo ist dir heute eine Zahl begegnet, die deine Einschätzung geprägt haben könnte?",
      videoSlot: false
    },

    {
      day: 13, week: 2,
      title: "Das berühmteste Denkrätsel der Welt",
      hook: "Drei Türen, ein Auto, zwei Ziegen. Und eine Antwort, die sich einfach falsch anfühlt.",
      revealAfter: true,
      erleben: {
        type: "module", module: "montyhall",
        intro: "Hinter einer Tür wartet ein Auto, hinter zweien eine Ziege. Wähle eine Tür. Ich öffne dann eine andere Tür mit einer Ziege – und du entscheidest: bleiben oder wechseln? Spiel ein paar Runden. Danach lassen wir den Computer 1000-mal spielen."
      },
      verstehen:
        "<p>Wechseln gewinnt – in 2 von 3 Fällen. Deine erste Wahl trifft das Auto nur mit Wahrscheinlichkeit 1/3; " +
        "mit 2/3 steht es hinter einer der anderen Türen. Wenn der Moderator dir davon die Ziegentür wegnimmt, " +
        "bündeln sich diese 2/3 auf der verbleibenden Tür.</p>" +
        "<p>Das Verrückte: Selbst wenn man das versteht, <em>fühlt</em> sich Bleiben besser an. Tausende " +
        "Mathematiker protestierten 1990, als Marilyn vos Savant die richtige Lösung veröffentlichte. " +
        "Erinnerst du dich an Tag 11? Belief geändert, Alief nicht. Deshalb: Die Simulation eben war keine Spielerei – " +
        "wiederholte Erfahrung ist der einzige Weg, die Intuition umzutrainieren.</p>",
      mitnehmen: "Wenn sich Mathematik falsch anfühlt, ist meistens das Gefühl falsch.",
      journal: "Hast du gewechselt oder bist du geblieben – und warum wirklich?",
      morgen: "<strong>Ein Gummiband</strong> (Armband-Größe). Morgen lernst du deinen ersten richtigen Zaubertrick.",
      videoSlot: false
    },

    {
      day: 14, week: 2,
      title: "Rückblick + dein erster Zaubertrick",
      hook: "Zeit, selbst zu zaubern. Du brauchst nur ein Gummiband.",
      erleben: {
        type: "text",
        text:
          "<p><strong>The Jumping Band – dein Wochen-Trick:</strong> Ein Gummiband liegt um Zeige- und Mittelfinger. " +
          "Du schließt kurz die Faust – und es springt wie von selbst auf Ring- und kleinen Finger.</p>" +
          "<ol class='mod-steps'>" +
          "<li>Gummiband um Zeige- und Mittelfinger legen.</li>" +
          "<li>Mit der anderen Hand das Band nach hinten spannen und <em>alle vier</em> Fingerspitzen tief hineinstecken – von außen sieht die geschlossene Faust normal aus.</li>" +
          "<li>Hand öffnen: Das Band springt auf die anderen beiden Finger.</li>" +
          "</ol>" +
          "<p><strong>Wichtig:</strong> Die ersten Versuche scheitern. Das ist Teil der Übung. Übe diese Woche jeden Tag zwei Minuten – am Tag 21 fragen wir nach.</p>"
      },
      verstehen:
        "<p>Dieser Trick wird weltweit in Therapie- und Bildungsprogrammen eingesetzt. Kinder mit halbseitiger " +
        "Lähmung lernen ihn in der „Breathe Magic“-Therapie – und entdecken dabei etwas Größeres: " +
        "Der Satz „Das kann ich nie“ ist keine Tatsache. Er ist eine <em>Vorhersage</em>. " +
        "Und Vorhersagen kann man widerlegen – durch Übung, Schritt für Schritt. " +
        "Der Slogan des Programms: <strong>„Actually, I can.“</strong></p>",
      mitnehmen: "„Das kann ich nicht“ ist eine Hypothese. Teste sie.",
      journal: "Wochen-Rückblick: Welcher Denkfehler dieser Woche ist dir im Alltag schon begegnet?",
      videoSlot: true
    },

    /* ================= WOCHE 3 ================= */

    {
      day: 15, week: 3,
      title: "Was Wissenschaft von Behauptung unterscheidet",
      hook: "„Das kann man eh nicht beweisen.“ – Doch. Man kann es oft widerlegen. Das reicht.",
      erleben: {
        type: "module", module: "testable_sort",
        intro: "Zehn Behauptungen. Deine Aufgabe: Welche kann man prüfen – und welche sind so gebaut, dass nichts sie je widerlegen könnte?"
      },
      verstehen:
        "<p>Eine Aussage ist wissenschaftlich, wenn sie sich <em>widerlegen</em> ließe – wenn man angeben kann, " +
        "welche Beobachtung sie kippen würde. „Dieses Armband harmonisiert deine Energie“ klingt gut, " +
        "ist aber so gebaut, dass nichts sie je widerlegen kann. Das macht sie nicht automatisch falsch – aber unprüfbar. " +
        "Und unprüfbar heißt: Du musst glauben statt wissen.</p>",
      mitnehmen: "Frag bei jeder Behauptung: Was müsste passieren, damit sie falsch wäre?",
      journal: "Welche Behauptung hast du zuletzt geglaubt, ohne zu fragen, wie man sie prüfen könnte?",
      videoSlot: false
    },

    {
      day: 16, week: 3,
      title: "Wie man Ergebnisse herbeizaubert",
      hook: "Heute wirst du Forscher – und findest garantiert einen sensationellen Zusammenhang. Garantiert.",
      revealAfter: true,
      erleben: {
        type: "module", module: "phacking",
        intro: "Willkommen im Labor. Deine Studie startet jetzt."
      },
      verstehen:
        "<p>Wer genug Variablen testet, findet immer irgendwo ein „signifikantes“ Ergebnis – durch puren " +
        "Zufall. Das heißt <strong>p-Hacking</strong>, und es ist der Zaubertrick unter den Forschungsfehlern: Das Publikum sieht " +
        "nur den Treffer, nicht die stillen Fehlversuche davor. Genau so kam „Schokolade macht schlank“ 2015 " +
        "in echte Zeitungen – eine absichtlich schlampige Studie, als Lehrstück inszeniert.</p>" +
        "<p>Deshalb gilt: Eine einzelne spektakuläre Studie beweist wenig. Erst Vorregistrierung " +
        "(Analyse <em>vor</em> der Datenerhebung festlegen) und Wiederholung durch andere macht Wissen daraus.</p>",
      mitnehmen: "Traue keinem Treffer, dessen Fehlversuche du nicht kennst.",
      journal: "Wo begegnet dir „Studien zeigen, dass ...“ am häufigsten – und wie prüfst du das?",
      videoSlot: false
    },

    {
      day: 17, week: 3,
      title: "Wie sicher bist du dir – in Prozent?",
      hook: "10 Fragen. Du musst nichts wissen – nur ehrlich einschätzen, was du nicht weißt.",
      revealAfter: true,
      erleben: {
        type: "module", module: "calibration",
        intro: "Gib zu jeder Frage ein Intervall an, in dem die richtige Antwort zu 80 % liegt. Nicht googeln – es geht um Selbsteinschätzung, nicht um Wissen."
      },
      verstehen:
        "<p>„Ich denke, es ist so“ kann man nicht überprüfen. „Ich bin zu 70 % sicher, dass es so ist“ " +
        "schon – und genau das trainieren die besten Prognostiker der Welt („Superforecaster“). " +
        "Gut kalibriert bist du, wenn deine 80%-Intervalle die Wahrheit in 8 von 10 Fällen enthalten. " +
        "Die meisten Menschen schaffen 4 bis 5 von 10: Wir sind systematisch übermütig – unsere gefühlte " +
        "Genauigkeit ist etwa doppelt so hoch wie unsere echte.</p>",
      mitnehmen: "Häng an jede wichtige Einschätzung eine Prozentzahl – dann kannst du dazulernen.",
      journal: "Bei welcher Sache warst du dir zuletzt „absolut sicher“ – und wie ist es ausgegangen?",
      videoSlot: false
    },

    {
      day: 18, week: 3,
      title: "Das Becherspiel: zwei Becher, eine Million",
      hook: "Ich habe bereits vorhergesagt, wie du dich gleich entscheidest. Und ich liege fast nie falsch.",
      revealAfter: true,
      erleben: {
        type: "module", module: "becherspiel",
        intro: "Das Newcomb-Becherspiel – eines der berühmtesten Paradoxa der Entscheidungstheorie, als Spiel."
      },
      verstehen:
        "<p>Du hast gerade das <strong>Newcomb-Paradox</strong> gespielt. Zwei glasklare Rechnungen, zwei entgegengesetzte Antworten:</p>" +
        "<p><strong>Dominanz-Logik:</strong> Der Inhalt von Becher 2 steht längst fest – deine Wahl ändert ihn nicht mehr. " +
        "Also nimm beide: Das bringt in <em>jedem</em> Fall 1.000 € mehr.<br>" +
        "<strong>Erwartungswert-Logik:</strong> Die Vorhersage stimmt zu 99 %. Wer nur Becher 2 nimmt, gewinnt im Schnitt " +
        "990.000 € – wer beide nimmt, nur 11.000 €. Also nimm nur Becher 2.</p>" +
        "<p>Beide Rechnungen sind fehlerfrei. Unter Berufsphilosophen stimmen bis heute 31 % für „beide“, " +
        "21 % für „nur Becher 2“ – und fast die Hälfte legt sich nicht fest. Hinter den zwei Logiken stecken " +
        "zwei Weltbilder: Ist die Zukunft schon festgelegt – oder ein offenes Feld von Wahrscheinlichkeiten, " +
        "in dem du wirklich frei wählst? Das Schöne: Dieses Rätsel muss man nicht lösen. " +
        "Man darf es <em>behalten</em>.</p>",
      mitnehmen: "Dein Einsatz verrät, was du wirklich glaubst – ehrlicher als jedes Argument.",
      journal: "Ein-Becher-Typ oder Zwei-Becher-Typ: Was bist du – und was sagt das über dein Weltbild?",
      videoSlot: true
    },

    {
      day: 19, week: 3,
      title: "Echter Zufall sieht falsch aus",
      hook: "Eine dieser Münzwurf-Serien ist echt, eine ausgedacht. Du wirst wahrscheinlich die falsche wählen.",
      revealAfter: true,
      erleben: {
        type: "module", module: "streaks",
        intro: "Zufalls-Detektiv in zwei Runden."
      },
      verstehen:
        "<p>Echter Zufall produziert Klumpen: Sechsmal Kopf hintereinander ist in einer langen Serie völlig normal. " +
        "Unser Gehirn hält solche Streaks für bedeutsam – so entstehen Glückssträhnen, „heiße Hände“ " +
        "und Verschwörungsmuster. Wir sehen Gesichter in Wolken und Signale im Rauschen.</p>" +
        "<p>Die Faustregel des Tages: Bevor du ein Muster deutest, rechne kurz nach (oder lass nachrechnen), " +
        "wie oft es durch puren Zufall entstehen würde. Die Antwort ist fast immer: öfter, als du denkst.</p>",
      mitnehmen: "Bevor du ein Muster deutest, frag: Könnte das einfach Zufall sein?",
      journal: "Welches „Muster“ in deinem Leben könnte bei ehrlicher Betrachtung Zufall sein?",
      videoSlot: false
    },

    {
      day: 20, week: 3,
      title: "Schlagzeilen-Check",
      hook: "Fünf Schlagzeilen. Alle klingen plausibel. Genau das ist das Problem.",
      erleben: {
        type: "module", module: "headline_check",
        intro: "Wende die Werkzeuge der Woche an: Was ist bei jeder Schlagzeile die eine Frage, die alles entscheidet?"
      },
      verstehen:
        "<p>Alles aus dieser Woche kommt hier zusammen: Testbarkeit (Tag 15), versteckte Fehlversuche (Tag 16), " +
        "Zufallsmuster (Tag 19). Fake News funktionieren wie schlechte Zaubertricks – sie lenken den Scheinwerfer " +
        "und lassen dich den Rest selbst ergänzen. Der beste Schutz ist kein Misstrauen gegen alles, sondern " +
        "trainierte Neugier: <em>Was fehlt hier? Wer hat gezählt? Was würde das widerlegen?</em></p>",
      mitnehmen: "Staunen schützt: Wer fragt, statt zu urteilen, ist schwerer zu manipulieren.",
      journal: "Welche Schlagzeile hat dich zuletzt empört – und hast du sie geprüft?",
      videoSlot: false
    },

    {
      day: 21, week: 3,
      title: "Rückblick & Jumping-Band-Check-in",
      hook: "Eine Woche Üben. Springt das Band schon?",
      erleben: {
        type: "module", module: "quiz",
        intro: "Erst der Check-in, dann drei schnelle Quiz-Fragen zur Woche.",
        quiz: [
          { q: "Wann ist eine Aussage wissenschaftlich prüfbar?",
            opts: ["Wenn ein Experte sie bestätigt", "Wenn man angeben kann, was sie widerlegen würde", "Wenn sie oft wiederholt wird"], correct: 1,
            expl: "Falsifizierbarkeit – Tag 15." },
          { q: "Warum beweist eine einzelne spektakuläre Studie wenig?",
            opts: ["Weil Forscher oft lügen", "Weil bei vielen Tests Zufallstreffer entstehen und Fehlversuche unsichtbar bleiben", "Weil Studien zu klein sind"], correct: 1,
            expl: "p-Hacking und Publikationsverzerrung – Tag 16." },
          { q: "Woran erkennt man eine ausgedachte „Zufallsserie“?",
            opts: ["Zu viele lange Streaks", "Zu wenige lange Streaks", "Zu viele Zahlen"], correct: 1,
            expl: "Menschen vermeiden Klumpen – echter Zufall klumpt. Tag 19." }
        ]
      },
      verstehen:
        "<p>Im Buch beschreibt Philemon – der Schnelle, der immer schon fertig war, bevor es losging – seinen " +
        "Wendepunkt so: <em>„Heute habe ich nicht verstanden – ich habe getan. Und es war mehr.“</em></p>" +
        "<p>Falls das Band noch nicht springt: gut so. Der Moment, in dem es zum ersten Mal klappt, " +
        "ist durch nichts zu ersetzen – gerade weil er nicht sofort kam.</p>",
      mitnehmen: "Verstehen kann man abkürzen. Können nicht.",
      journal: "Wie fühlt sich das Üben an – und was sagt dein innerer Kommentator dazu?",
      videoSlot: false
    },

    /* ================= WOCHE 4 ================= */

    {
      day: 22, week: 4,
      title: "Noise: Der Zufall in deinen Urteilen",
      hook: "Dieselbe Frage, zwei Zeitpunkte, zwei verschiedene Antworten – von dir.",
      revealAfter: true,
      erleben: {
        type: "module", module: "noise_retest",
        intro: "Ein Selbsttest mit deiner eigenen Vergangenheit."
      },
      verstehen:
        "<p><strong>Bias</strong> ist die systematische Abweichung – <strong>Noise</strong> das Rauschen: Dieselbe Person beurteilt denselben Fall " +
        "je nach Tageszeit, Laune und Wetter verschieden. Kahnemans Team hat es gemessen: Richter verhängen " +
        "vor der Mittagspause härtere Strafen, Radiologen bewerten dasselbe Röntgenbild an verschiedenen Tagen " +
        "verschieden, Versicherungsprüfer weichen um 50 % voneinander ab – und von sich selbst.</p>" +
        "<p>Erste Hilfe gegen Noise: wichtige Urteile strukturieren, in Teilfragen zerlegen, " +
        "und die wirklich wichtigen zeitversetzt wiederholen – so wie eben im Test.</p>",
      mitnehmen: "Triff wichtige Entscheidungen nie nur einmal.",
      journal: "Welche Entscheidung würdest du heute anders treffen als letzte Woche – ohne neue Fakten?",
      videoSlot: false
    },

    {
      day: 23, week: 4,
      title: "Misdirection im Alltag",
      hook: "Dieser Werbetext lenkt dich an fünf Stellen. Findest du sie?",
      revealAfter: true,
      erleben: {
        type: "module", module: "misdirection_text",
        intro: "Lies wie ein Zauberer: Wo wird dein Scheinwerfer geführt?"
      },
      verstehen:
        "<p>Jetzt, wo du Misdirection aus der Zauberkunst kennst, siehst du sie überall: das Rabattschild " +
        "(Anker!), der Countdown im Onlineshop (Zeitdruck!), die Schlagzeile, die eine Frage stellt, statt eine " +
        "Antwort zu geben. Der Zauberforscher Hughes hat Misdirection-Techniken im Alltag katalogisiert – " +
        "sein Gegenmittel ist entwaffnend simpel: <em>ask more questions</em> – stell mehr Fragen.</p>",
      mitnehmen: "Wo Eile erzeugt wird, wird meist etwas versteckt.",
      journal: "Welche Misdirection hast du heute entdeckt?",
      videoSlot: false
    },

    {
      day: 24, week: 4,
      title: "Die Kraft der Begrenzung",
      hook: "Weniger Freiheit, bessere Ideen. Klingt falsch? Probier's aus.",
      erleben: {
        type: "module", module: "constraint_creative",
        intro: "Zwei Runden Ideen-Sprint – einmal frei, einmal begrenzt."
      },
      verstehen:
        "<p>Unbegrenzte Möglichkeiten lähmen; kluge Begrenzungen fokussieren. Zauberer entwickeln ihre besten " +
        "Tricks unter absurden Einschränkungen („nur ein Gummiband“), Wissenschaftler ihre besten " +
        "Experimente durch scharf gestellte Fragen. Ein wohldefiniertes Problem ist die halbe Lösung – " +
        "und die meisten „unlösbaren“ Probleme sind in Wahrheit nur unscharf gestellte.</p>",
      mitnehmen: "Wenn du feststeckst: Verkleinere das Problem, nicht den Anspruch.",
      journal: "Welches deiner Probleme ist eigentlich noch gar keine richtige Frage?",
      videoSlot: false
    },

    {
      day: 25, week: 4,
      title: "Zaubersprüche für den Alltag",
      hook: "„Das kann ich nicht“ und „Das kann ich noch nicht“ – ein Wort, zwei Leben.",
      erleben: {
        type: "module", module: "reframe",
        intro: "Vier Sätze, die Türen zuschlagen. Deine Aufgabe: Bau sie zu Türöffnern um."
      },
      verstehen:
        "<p>Sprache ist nicht nur Ausdruck des Denkens – sie formt es. Kleine Ersetzungen wirken wie Zaubersprüche: " +
        "„noch nicht“ statt „nicht“ öffnet eine Zukunft; „Wie kann das sein?“ statt " +
        "„Das ist doch Quatsch“ öffnet ein Gespräch. Kein Hokuspokus – nur die Erkenntnis von Tag 4: " +
        "Dein Gehirn vollendet die Sätze, die du ihm gibst.</p>",
      mitnehmen: "Achte eine Woche auf dein „immer“, „nie“ und „kann ich nicht“.",
      journal: "Welchen Satz über dich selbst wiederholst du ständig – und stimmt er wirklich?",
      videoSlot: false
    },

    {
      day: 26, week: 4,
      title: "Staunen gegen Spaltung",
      hook: "Denk an eine Meinung, bei der du dir absolut sicher bist. Und jetzt kommt die schwerste Übung des Kurses.",
      erleben: {
        type: "module", module: "perspective",
        intro: "Drei Schritte. Nimm dir Zeit – das hier ist der Ernstfall des Kurses."
      },
      verstehen:
        "<p>Polarisierung lebt davon, dass wir Menschen in Positionen verwandeln. Staunen macht das Gegenteil: " +
        "Es ersetzt das Urteil („Wie kann man nur!“) durch die Forscherfrage („Wie kommt ein " +
        "vernünftiger Mensch dahin?“). Das ist keine Schwäche und kein Relativismus – es ist der 2-4-6-Test " +
        "von Tag 9, angewendet auf Menschen: die eigene Sicht ernsthaft zu widerlegen versuchen, " +
        "bevor man sie für bewiesen hält.</p>",
      mitnehmen: "Neugier auf Menschen statt Urteil über Positionen.",
      journal: "Bei wem hast du aufgehört, neugierig zu sein?",
      videoSlot: false
    },

    {
      day: 27, week: 4,
      title: "Der Körper lernt mit",
      hook: "Eine 3-Minuten-Übung mit den Augen – und dein Nervensystem schaltet um.",
      erleben: {
        type: "text",
        text:
          "<p><strong>Die Basisübung (3 Minuten):</strong></p>" +
          "<ol class='mod-steps'>" +
          "<li>Bequem sitzen oder liegen. Hände hinter dem Kopf verschränken, Finger liegen sanft über dem Hinterkopf.</li>" +
          "<li>Ohne den Kopf zu bewegen: Augen so weit wie möglich nach <strong>rechts</strong> führen. Halten. Warten, bis du spontan gähnst, schluckst oder seufzt (30 Sekunden bis 2 Minuten). Dann Augen zur Mitte.</li>" +
          "<li>Dasselbe nach <strong>links</strong>.</li>" +
          "<li>Kurz innehalten: Wie hat sich die Qualität deiner Aufmerksamkeit verändert?</li>" +
          "</ol>"
      },
      verstehen:
        "<p>Kein Hokuspokus, sondern Neurophysiologie: Extreme Augenbewegungen aktivieren über einen alten Reflex " +
        "das parasympathische Nervensystem – Puls runter, Aufmerksamkeit weit. Das Gähnen ist das Signal des " +
        "Umschaltens. Lernbereitschaft ist eben nicht nur Willenssache, sondern auch ein Körperzustand. " +
        "Die Übung eignet sich vor allem, was Offenheit braucht: Lernen, schwierige Gespräche, wichtige Entscheidungen.</p>",
      mitnehmen: "Erst den Zustand ändern, dann das Problem angehen.",
      journal: "Was hat die Übung mit dir gemacht?",
      videoSlot: true
    },

    {
      day: 28, week: 4,
      title: "Finale: Dein Perlenband",
      hook: "28 Tage, 28 Perlen. Schau sie dir an – jede war ein kleines Wunder.",
      erleben: {
        type: "module", module: "quiz",
        intro: "Das Abschluss-Quiz: fünf Fragen quer durch den Kurs.",
        quiz: [
          { q: "Was ist der zuverlässigste Weg, eine gefühlte Überzeugung (Alief) zu ändern?",
            opts: ["Ein sehr gutes Argument", "Wiederholte eigene Erfahrung", "Mehr Information"], correct: 1,
            expl: "Beliefs updaten durch Argumente, Aliefs nur durch Erfahrung – Tag 11 und 13." },
          { q: "Wie testet man eine Hypothese wissenschaftlich?",
            opts: ["Man sucht Beispiele, die sie bestätigen", "Man sucht gezielt nach dem, was sie widerlegen würde", "Man fragt möglichst viele Menschen"], correct: 1,
            expl: "Die Lehre des 2-4-6-Tests – Tag 9." },
          { q: "Was macht eine Information Gap?",
            opts: ["Sie verwirrt", "Sie erzeugt Neugier und Lernmotivation", "Sie führt zu Fehlern"], correct: 1,
            expl: "Die Lücke zwischen Sehen und Verstehen ist der stärkste Lernmotor – Tag 6." },
          { q: "Warum sollte man wichtige Urteile mehrfach und strukturiert treffen?",
            opts: ["Wegen Noise – dieselbe Person urteilt zu verschiedenen Zeiten verschieden", "Weil man sonst zu langsam ist", "Damit andere zustimmen"], correct: 0,
            expl: "Noise – Tag 22." },
          { q: "Was ist „Das kann ich nicht“?",
            opts: ["Eine Tatsache", "Eine Vorhersage – und damit testbar", "Eine Ausrede"], correct: 1,
            expl: "Actually, I can. – Tag 14." }
        ]
      },
      verstehen:
        "<p>Du hast in 28 Tagen erlebt, wie dein Gehirn vorhersagt statt abbildet, bestätigt statt prüft, " +
        "Muster im Rauschen sieht und sich von Ankern und Scheinwerfern lenken lässt. Und du hast das Gegenmittel " +
        "kennengelernt – nicht Zynismus, sondern Staunen: die Bereitschaft, bei „Wie kann das sein?“ " +
        "einen Moment länger zu bleiben.</p>" +
        "<p>Wenn du tiefer einsteigen willst: Dieser Kurs ist die Einführung in das Buch " +
        "<em>Wissenschaft &amp; Zauberkunst</em> – dort warten die vollständigen Experimente, die Geschichten von " +
        "Mara und Philemon und der Werkzeugkasten für Unterricht, Seminare und Organisationen.</p>",
      mitnehmen: "Actually, I can.",
      journal: "Was nimmst du aus diesen 28 Tagen mit – in einem Satz?",
      videoSlot: false
    }
  ]
};
