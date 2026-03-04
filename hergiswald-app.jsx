import { useState, useEffect } from "react";

const GOLD = "#C9A056";
const DEEP = "#14102A";
const CREAM = "#F4EDD8";
const BURGUNDY = "#7B2D42";
const TEAL = "#2A5E6A";
const FOREST = "#2A4A2E";

const embleme = [
  { id: "West 2", name: "Der Brennspiegel", symbol: "◉", color: "#8B4A1A", motto: "EXARDESCET IGNIS", mottoDE: "Ein Feuer wird entbrennen", quelle: "Ps 38,4", desc: "Maria ist die Gnadenmittlerin zwischen Gott und den Menschen, in deren Herzen sie die Liebe entfacht. Zu ihr passt das Bild des Brennspiegels.", bedeutung: "Maria als Entzünderin der Gottesliebe" },
  { id: "West 12", name: "Der Papagei", symbol: "❧", color: "#2A6A2A", motto: "EXCUBAT IN CUSTODIIS", mottoDE: "Er hält Wache", quelle: "Emblembuch", desc: "Damit seine Artgenossen ungefährdet fressen können, sitzt der Papagei auf dem Baum und hält Wache. Ein Sinnbild für Marias mütterliche Fürsorge.", bedeutung: "Maria als Beschützerin der Gläubigen" },
  { id: "Süd 13", name: "Die Feuerlilien", symbol: "✿", color: "#9B4A1A", motto: "AUREUM, QUIA CHARITATIS LILIUM", mottoDE: "Golden, weil sie die Lilie der Liebe ist", quelle: "Emblembuch", desc: "Die rot-goldene Feuerlilie verweist auf Marias flammende Gottes- und Nächstenliebe.", bedeutung: "Maria als Inbegriff der göttlichen Liebe" },
  { id: "Süd 30", name: "Das Einhorn", symbol: "⟁", color: "#5A3A8A", motto: "VIRGINEM QUÆRO", mottoDE: "Ich suche die Jungfrau", quelle: "Legendentradition", desc: "Das stolze Fabeltier, das erst im Schoss einer Jungfrau zahm wird, ist ein altes Mariensymbol.", bedeutung: "Maria als jungfräuliche Mutter" },
  { id: "Süd 46", name: "Die Himmelspforte", symbol: "⊓", color: "#1A4A6A", motto: "NON NISI PER ME", mottoDE: "Nur durch mich", quelle: "Ez 44,1–3", desc: "Die verschlossene Pforte verweist auf das Paradox der Jungfrau und Mutter. Am Heilsgeschehen der Inkarnation war Maria unmittelbar beteiligt.", bedeutung: "Maria als Pforte des Heils" },
  { id: "Nord 14", name: "Das Labyrinth", symbol: "◎", color: "#6A4A1A", motto: "SPECIES DECIPIT", mottoDE: "Die Schönheit täuscht", quelle: "Emblembuch", desc: "Das spiralförmige Labyrinth versinnbildlicht die Irrwege der trügerischen Welt. Anders Maria: Als Helferin zeigt sie den Weg zum Heil.", bedeutung: "Maria als Führerin durch die Irrwege der Welt" },
  { id: "Nord 70", name: "Der Schirm", symbol: "⌂", color: "#2A5A6A", motto: "ET AB ÆSTU ET A PLUVIA", mottoDE: "Vor Hitze und vor Regen", quelle: "Emblembuch", desc: "Als Schirmherrin und Beschützerin gleicht Maria dem blauen Schirm, der vor allen Widrigkeiten des Lebens schützt.", bedeutung: "Maria als Schirmherrin" },
  { id: "Ost 29", name: "Das gefangene Herz", symbol: "❤", color: "#8B2A2A", motto: "CAPIT NON PREMIT", mottoDE: "Sie fängt, doch zerdrückt sie nicht", quelle: "Emblembuch", desc: "Das Sinnbild zeigt Maria als gnadenreiche Seelenfängerin. Wie ein Vogelsteller fängt sie die Herzen der Gläubigen, doch zerdrückt sie diese nicht.", bedeutung: "Maria als liebevolle Seelenfängerin" },
];

const quizFragen = [
  { q: "Wie viele Tafeln umfasst der Bilderhimmel von Hergiswald insgesamt?", options: ["200", "307", "324", "153"], correct: 2, erkl: "324 Tafeln – 307 an der Decke und 17 an der Orgelempore. Die Quersumme ergibt 9 = 3×3, die Zahl der Trinität – theologisch bewusst gewählt." },
  { q: "Wer malte den Bilderhimmel im Jahr 1654?", options: ["Ludwig von Wyl", "Kaspar Meglinger", "Andreas Rassmann", "Louis Pfyffer"], correct: 1, erkl: "Kaspar Meglinger (1595 – nach 1667) malte den Bilderhimmel nach Vorgaben des Luzerner Kapuziners Ludwig von Wyl." },
  { q: "Was bedeutet das Motto des Brennspiegels (West 2): EXARDESCET IGNIS?", options: ["Ein Licht leuchtet auf", "Ein Feuer wird entbrennen", "Die Flamme erlischt nie", "Das Licht siegt über die Nacht"], correct: 1, erkl: "Ps 38,4 – ein Feuer wird entbrennen. Maria entfacht in den Herzen der Menschen die Gottesliebe wie ein Brennspiegel das Sonnenlicht bündelt." },
  { q: "Was stellt die Loretokapelle im Innern der Wallfahrtskirche dar?", options: ["Eine Kopie der Sixtinischen Kapelle", "Das heilige Häuschen aus Nazareth", "Die Grabkapelle Marias", "Eine barocke Taufkapelle"], correct: 1, erkl: "Die Loretokapelle (9,5 × 4,1 m, wie in Loreto) vergegenwärtigt das heilige Häuschen aus Nazareth, das der Legende nach nach Loreto geflogen sein soll." },
  { q: "Was bedeutet das Motto des Einhorns (Süd 30): VIRGINEM QUÆRO?", options: ["Ich bin unsterblich", "Ich suche die Jungfrau", "Nur durch mich", "Die Schönheit täuscht"], correct: 1, erkl: "Das Fabeltier wird erst im Schosse einer Jungfrau zahm – ein altes Sinnbild für Maria als Jungfrau und Mutter." },
];

const audiostationen = [
  { id: 1, ort: "Pilgerweg", icon: "🌲", title: "Der Wald empfängt Sie", min: "2:30", text: "Sie betreten den Hergiswald auf 789 Meter über Meer, am nördlichen Abhang des Pilatus. Seit Jahrhunderten ziehen Pilger diesen Weg. Aus einer kleinen Waldkapelle eines Einsiedlers entstand hier einer der schönsten Sakralbauten des Frühbarock in der Schweiz." },
  { id: 2, ort: "Vorplatz", icon: "⛪", title: "Die Anlage erscheint", min: "2:45", text: "Vor Ihnen die 1662 geweihte Wallfahrtskirche. Kirche, Kapellen und das neue Gasthaus des Bündner Architekten Gion A. Caminada – das Ortsbild trägt den Titel «Ortsbild von nationaler Bedeutung»." },
  { id: 3, ort: "Eingang", icon: "🏛️", title: "Das Ende der Welt", min: "3:00", text: "Halten Sie inne an den zwei tuskischen Sandsteinsäulen. Sie markieren symbolisch das Ende der Welt – denn an der Orgelempore zeigt das zentrale Emblem Christus zwischen den Herakles-Säulen: NESCIO TERMINUM – Ich kenne keine Grenzen." },
  { id: 4, ort: "Kircheninneres", icon: "✨", title: "Der erste Blick nach oben", min: "4:00", text: "Treten Sie ein und schauen Sie auf. 324 Tafeln. Jede ein Symbol. Alle verweisen auf Maria – die Himmelskönigin und Patronin Luzerns. Kaspar Meglinger malte diesen Zyklus 1654. Es ist der weltweit umfangreichste Sinnbilder-Zyklus seiner Art." },
  { id: 5, ort: "Loretokapelle", icon: "🕯️", title: "Das Kirchlein in der Kirche", min: "3:30", text: "Im Zentrum steht die Loretokapelle – freigestellt, nur 9,5 Meter lang, mit blau bemaltem Tonnengewölbe und goldenen Sternen. In der Rundbogennische thront die schwarz bemalte Loretomadonna." },
  { id: 6, ort: "Seitenkapellen", icon: "🖼️", title: "Der Himmel in den Kapellen", min: "3:15", text: "In der Felixkapelle und der Antoniuskapelle setzt sich der Bilderhimmel fort. Entstanden um 1656, zeigen die Gewölbe fünf bis sechs Marienembleme – der fromme Lobpreis hallt in die kleinen Nebenkapellen hinein." },
];

const meditWorte = [
  { wort: "Stille", symbol: "◎", farbe: "#2A4A6A" },
  { wort: "Schutz", symbol: "⌂", farbe: "#2A5A3A" },
  { wort: "Licht", symbol: "◉", farbe: "#8B6A1A" },
  { wort: "Heimkehr", symbol: "⊓", farbe: "#4A2A6A" },
  { wort: "Vertrauen", symbol: "❤", farbe: "#6A2A2A" },
];

export default function HergiswaldApp() {
  const [screen, setScreen] = useState("splash");
  const [selectedEmblem, setSelectedEmblem] = useState(null);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showErkl, setShowErkl] = useState(false);
  const [audioIdx, setAudioIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [meditPhase, setMeditPhase] = useState(0);
  const [meditWord, setMeditWord] = useState(null);
  const [hov, setHov] = useState(null);

  useEffect(() => {
    if (screen === "splash") { const t = setTimeout(() => setScreen("home"), 3000); return () => clearTimeout(t); }
  }, [screen]);

  useEffect(() => {
    if (meditPhase === 1) { const t = setTimeout(() => setMeditPhase(2), 2200); return () => clearTimeout(t); }
  }, [meditPhase]);

  const handleAnswer = (i) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(i);
    if (i === quizFragen[quizIdx].correct) setQuizScore(s => s + 1);
    setShowErkl(true);
  };

  const nextQuestion = () => {
    setShowErkl(false); setSelectedAnswer(null);
    if (quizIdx + 1 >= quizFragen.length) setQuizDone(true);
    else setQuizIdx(q => q + 1);
  };

  const css = `
    @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
    @keyframes pulse{0%,100%{opacity:0.35}50%{opacity:1}}
    @keyframes rotateSlow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    @keyframes glow{0%,100%{opacity:0.5;text-shadow:none}50%{opacity:1;text-shadow:0 0 30px rgba(201,160,86,0.6)}}
    *{box-sizing:border-box} ::-webkit-scrollbar{width:0}
  `;

  const S = {
    app: { fontFamily: "'Palatino Linotype', Palatino, 'Book Antiqua', serif", background: DEEP, color: CREAM, minHeight: "100vh", maxWidth: 430, margin: "0 auto", position: "relative" },
    page: { padding: "0 0 90px" },
    header: { padding: "16px 20px 12px", borderBottom: `1px solid rgba(201,160,86,0.18)`, background: `rgba(20,16,42,0.98)`, position: "sticky", top: 0, zIndex: 10 },
    nav: { display: "flex", justifyContent: "space-around", padding: "9px 4px", borderTop: `1px solid rgba(201,160,86,0.2)`, background: `rgba(18,14,36,0.99)`, position: "fixed", bottom: 0, width: "100%", maxWidth: 430, zIndex: 10 },
    navBtn: (a) => ({ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "6px 10px", borderRadius: 10, background: a ? `rgba(201,160,86,0.13)` : "transparent", border: "none", cursor: "pointer", color: a ? GOLD : `rgba(244,237,216,0.4)`, fontSize: 10, letterSpacing: 1, textTransform: "uppercase", transition: "all 0.2s" }),
    card: { background: `rgba(255,255,255,0.035)`, border: `1px solid rgba(201,160,86,0.17)`, borderRadius: 16, margin: "10px 16px", padding: 18 },
    goldLine: { width: 44, height: 2, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, margin: "14px auto" },
    btn: (v = "gold") => ({ padding: "12px 28px", borderRadius: 30, border: v === "gold" ? "none" : `1px solid ${GOLD}`, cursor: "pointer", fontFamily: "inherit", fontSize: 14, letterSpacing: 1, fontWeight: 600, background: v === "gold" ? `linear-gradient(135deg, ${GOLD}, #9B7422)` : "transparent", color: v === "gold" ? DEEP : GOLD, transition: "all 0.2s" }),
    modal: { position: "fixed", inset: 0, background: "rgba(12,8,26,0.97)", zIndex: 200, display: "flex", flexDirection: "column", padding: "20px", overflowY: "auto" },
  };

  if (screen === "splash") return (
    <div style={{ ...S.app, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: `radial-gradient(ellipse at 50% 40%, #221850 0%, ${DEEP} 65%)`, textAlign: "center", padding: 32 }}>
      <style>{css}</style>
      <div style={{ fontSize: 52, color: GOLD, opacity: 0.65, animation: "rotateSlow 28s linear infinite", marginBottom: 18 }}>✦</div>
      <div style={{ fontSize: 34, color: GOLD, fontWeight: 400, letterSpacing: 2, lineHeight: 1.25, animation: "fadeUp 1.6s ease both" }}>Bilderhimmel<br />Hergiswald</div>
      <div style={{ width: 48, height: 2, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, margin: "18px auto" }} />
      <div style={{ fontSize: 12, color: CREAM, opacity: 0.45, letterSpacing: 4, textTransform: "uppercase", animation: "fadeUp 1.6s 0.4s ease both" }}>Wallfahrtskirche · 789 m ü. M.</div>
      <div style={{ marginTop: 52, fontSize: 11, color: GOLD, opacity: 0.45, animation: "pulse 2s infinite", letterSpacing: 3 }}>WIRD GELADEN …</div>
    </div>
  );

  const tabs = [
    { id: "home", icon: "⛪", label: "Start" },
    { id: "embleme", icon: "✦", label: "Embleme" },
    { id: "audio", icon: "🎧", label: "Audiowalk" },
    { id: "quiz", icon: "📖", label: "Quiz" },
    { id: "innehalten", icon: "☽", label: "Stille" },
  ];

  const renderHome = () => (
    <div style={S.page}>
      <div style={{ textAlign: "center", padding: "26px 24px 10px" }}>
        <div style={{ fontSize: 42, color: GOLD, opacity: 0.65, animation: "rotateSlow 38s linear infinite", display: "inline-block" }}>✦</div>
        <div style={{ fontSize: 25, color: GOLD, fontWeight: 400, letterSpacing: 1, lineHeight: 1.35, marginTop: 10 }}>Willkommen im<br />Bilderhimmel</div>
        <div style={S.goldLine} />
        <div style={{ fontSize: 13, color: CREAM, opacity: 0.7, lineHeight: 1.8, padding: "0 6px" }}>
          Die 1662 geweihte Wallfahrtskirche Hergiswald steht auf einer Waldlichtung am nördlichen Abhang des Pilatus – ein einzigartiger Sakralbau des Frühbarock in der Schweiz.
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11, padding: "8px 16px 4px" }}>
        {[
          { icon: "✦", title: "324 Embleme", sub: "Mariensymbole entdecken", target: "embleme", c: TEAL },
          { icon: "🎧", title: "Audiowalk", sub: "6 Stationen erleben", target: "audio", c: BURGUNDY },
          { icon: "📖", title: "Wissensquiz", sub: "5 echte Fragen", target: "quiz", c: FOREST },
          { icon: "☽", title: "Innehalten", sub: "Stille & Meditation", target: "innehalten", c: "#2A3A6A" },
        ].map(item => (
          <div key={item.target} onClick={() => setScreen(item.target)}
            style={{ background: `linear-gradient(135deg, ${item.c}40, ${item.c}16)`, border: `1px solid ${item.c}60`, borderRadius: 18, padding: "17px 13px", cursor: "pointer", textAlign: "center", transition: "all 0.2s" }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{item.icon}</div>
            <div style={{ fontSize: 14, color: GOLD, fontWeight: 600 }}>{item.title}</div>
            <div style={{ fontSize: 11, color: CREAM, opacity: 0.5, marginTop: 3 }}>{item.sub}</div>
          </div>
        ))}
      </div>
      <div style={S.card}>
        <div style={{ fontSize: 11, color: GOLD, letterSpacing: 3, textTransform: "uppercase", marginBottom: 9 }}>Der Bilderhimmel</div>
        <div style={{ fontSize: 13, color: CREAM, opacity: 0.83, lineHeight: 1.78 }}>
          Mit seinen <strong style={{ color: GOLD }}>324 Tafeln</strong> ist der Bilderhimmel von Hergiswald der weltweit umfangreichste Sinnbilder-Zyklus seiner Art – gemalt 1654 von <strong style={{ color: GOLD }}>Kaspar Meglinger</strong> nach dem Programm des Kapuziners Ludwig von Wyl.
        </div>
      </div>
      <div style={S.card}>
        <div style={{ fontSize: 11, color: GOLD, letterSpacing: 3, textTransform: "uppercase", marginBottom: 9 }}>Die Schwarze Madonna</div>
        <div style={{ fontSize: 13, color: CREAM, opacity: 0.83, lineHeight: 1.78 }}>
          Im Herzen der Anlage steht die <strong style={{ color: GOLD }}>Loretokapelle</strong> – ein freistehender Sakralraum (9,5 × 4,1 m) mit blau bemaltem Tonnengewölbe und goldenen Sternen. In der Rundbogennische thront die schwarz bemalte Loretomadonna.
        </div>
      </div>
    </div>
  );

  const renderEmbleme = () => (
    <div style={S.page}>
      <div style={{ padding: "12px 16px 6px", textAlign: "center", fontSize: 12, color: CREAM, opacity: 0.48 }}>
        Alle 324 Tafeln verweisen auf Maria — Tippen Sie auf ein Emblem
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: "8px 16px" }}>
        {embleme.map(e => (
          <div key={e.id} onClick={() => setSelectedEmblem(e)}
            onMouseEnter={() => setHov(e.id)} onMouseLeave={() => setHov(null)}
            style={{ background: `linear-gradient(135deg, ${e.color}42, ${e.color}18)`, border: `1px solid ${hov === e.id ? GOLD : e.color + "50"}`, borderRadius: 16, padding: "15px 13px", cursor: "pointer", transition: "all 0.2s", transform: hov === e.id ? "scale(1.03)" : "scale(1)" }}>
            <div style={{ fontSize: 26, color: CREAM, marginBottom: 5, opacity: 0.88 }}>{e.symbol}</div>
            <div style={{ fontSize: 13, color: GOLD, fontWeight: 600, marginBottom: 2 }}>{e.name}</div>
            <div style={{ fontSize: 10, color: CREAM, opacity: 0.38, letterSpacing: 1 }}>{e.id}</div>
            <div style={{ fontSize: 10, color: CREAM, opacity: 0.5, fontStyle: "italic", marginTop: 4, lineHeight: 1.4 }}>{e.motto}</div>
          </div>
        ))}
      </div>
      {selectedEmblem && (
        <div style={S.modal}>
          <button onClick={() => setSelectedEmblem(null)} style={{ alignSelf: "flex-end", background: "none", border: "none", color: CREAM, fontSize: 24, cursor: "pointer", opacity: 0.45, marginBottom: 6 }}>✕</button>
          <div style={{ width: 78, height: 78, borderRadius: "50%", background: `radial-gradient(${selectedEmblem.color}95, ${selectedEmblem.color}28)`, border: `2px solid ${selectedEmblem.color}88`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", fontSize: 34, boxShadow: `0 0 40px ${selectedEmblem.color}50`, color: CREAM }}>
            {selectedEmblem.symbol}
          </div>
          <div style={{ textAlign: "center", marginBottom: 6 }}>
            <div style={{ fontSize: 11, color: GOLD, opacity: 0.55, letterSpacing: 3, textTransform: "uppercase" }}>{selectedEmblem.id}</div>
            <div style={{ fontSize: 22, color: GOLD, marginTop: 4 }}>{selectedEmblem.name}</div>
          </div>
          <div style={S.goldLine} />
          <div style={{ background: `rgba(201,160,86,0.08)`, border: `1px solid rgba(201,160,86,0.22)`, borderRadius: 12, padding: "13px 15px", marginBottom: 14, textAlign: "center" }}>
            <div style={{ fontSize: 14, color: GOLD, fontStyle: "italic", letterSpacing: 1, marginBottom: 5 }}>{selectedEmblem.motto}</div>
            <div style={{ fontSize: 13, color: CREAM, opacity: 0.68 }}>«{selectedEmblem.mottoDE}»</div>
            <div style={{ fontSize: 11, color: CREAM, opacity: 0.35, marginTop: 4 }}>{selectedEmblem.quelle}</div>
          </div>
          <div style={{ fontSize: 14, color: CREAM, lineHeight: 1.8, opacity: 0.86, marginBottom: 14 }}>{selectedEmblem.desc}</div>
          <div style={{ background: `rgba(201,160,86,0.06)`, border: `1px solid rgba(201,160,86,0.18)`, borderRadius: 12, padding: "11px 15px", marginBottom: 22 }}>
            <div style={{ fontSize: 10, color: GOLD, letterSpacing: 3, textTransform: "uppercase", marginBottom: 5 }}>Bedeutung</div>
            <div style={{ fontSize: 13, color: CREAM, fontStyle: "italic", opacity: 0.78 }}>{selectedEmblem.bedeutung}</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <button style={S.btn()} onClick={() => setSelectedEmblem(null)}>Zurück zu den Emblemen</button>
          </div>
        </div>
      )}
    </div>
  );

  const renderAudio = () => (
    <div style={S.page}>
      <div style={{ padding: "12px 16px 4px", textAlign: "center", fontSize: 12, color: CREAM, opacity: 0.45 }}>Begleiter vom Pilgerweg bis in die Kapelle</div>
      {audiostationen.map((st, i) => {
        const isActive = audioIdx === i, isDone = i < audioIdx;
        return (
          <div key={st.id} onClick={() => { setAudioIdx(i); setPlaying(false); }}
            style={{ background: isActive ? `rgba(201,160,86,0.1)` : "rgba(255,255,255,0.02)", border: `1px solid ${isActive ? GOLD : "rgba(201,160,86,0.1)"}`, borderRadius: 16, margin: "8px 16px", padding: "13px 15px", display: "flex", gap: 13, cursor: "pointer", transition: "all 0.2s", alignItems: "center" }}>
            <div onClick={(e) => { e.stopPropagation(); setAudioIdx(i); setPlaying(p => audioIdx === i ? !p : true); }}
              style={{ width: 44, height: 44, borderRadius: "50%", background: isActive ? GOLD : "rgba(201,160,86,0.14)", border: `2px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 17, color: isActive ? DEEP : GOLD, cursor: "pointer" }}>
              {isDone ? "✓" : isActive && playing ? "⏸" : "▶"}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, color: GOLD, opacity: 0.55, letterSpacing: 2, textTransform: "uppercase" }}>Station {st.id} · {st.ort}</div>
              <div style={{ fontSize: 14, color: isActive ? GOLD : CREAM, fontWeight: isActive ? 600 : 400, marginTop: 2 }}>{st.title}</div>
              <div style={{ fontSize: 10, color: CREAM, opacity: 0.38, marginTop: 2 }}>{st.icon} {st.min} Min.</div>
            </div>
          </div>
        );
      })}
      {playing && (
        <div style={{ ...S.card, background: `rgba(201,160,86,0.07)`, border: `1px solid rgba(201,160,86,0.28)`, textAlign: "center" }}>
          <div style={{ fontSize: 10, color: GOLD, letterSpacing: 3, textTransform: "uppercase", marginBottom: 9 }}>{audiostationen[audioIdx].icon} {audiostationen[audioIdx].ort}</div>
          <div style={{ fontSize: 13, color: CREAM, lineHeight: 1.8, fontStyle: "italic", opacity: 0.83, marginBottom: 12 }}>{audiostationen[audioIdx].text}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 4 }}>
            {[1,2,3,4,5].map(i => <div key={i} style={{ width: 4, background: GOLD, borderRadius: 4, height: 8 + i * 4, animation: `pulse ${0.5 + i * 0.1}s ease-in-out infinite` }} />)}
          </div>
        </div>
      )}
    </div>
  );

  const renderQuiz = () => {
    if (quizDone) return (
      <div style={{ ...S.page, textAlign: "center", padding: "40px 24px 100px" }}>
        <div style={{ fontSize: 52, marginBottom: 10 }}>{quizScore >= 4 ? "🌟" : quizScore >= 3 ? "✦" : "📖"}</div>
        <div style={{ fontSize: 34, color: GOLD }}>{quizScore} / {quizFragen.length}</div>
        <div style={{ fontSize: 17, color: CREAM, marginTop: 4 }}>{quizScore === 5 ? "Ausgezeichnet!" : quizScore >= 3 ? "Sehr gut!" : "Gut versucht!"}</div>
        <div style={S.goldLine} />
        <div style={{ fontSize: 13, color: CREAM, opacity: 0.68, lineHeight: 1.78, padding: "0 10px" }}>
          {quizScore >= 4 ? "Sie kennen den Bilderhimmel bereits sehr gut. Kaspar Meglinger wäre stolz auf Sie." : "Der Bilderhimmel hält noch viele Geheimnisse bereit – lassen Sie sich von der Führung inspirieren."}
        </div>
        <div style={{ marginTop: 28 }}>
          <button style={S.btn()} onClick={() => { setQuizIdx(0); setQuizScore(0); setQuizDone(false); setSelectedAnswer(null); setShowErkl(false); }}>Nochmals spielen</button>
        </div>
      </div>
    );
    const q = quizFragen[quizIdx];
    return (
      <div style={S.page}>
        <div style={{ height: 3, background: `linear-gradient(90deg, ${GOLD} ${(quizIdx / quizFragen.length) * 100}%, rgba(201,160,86,0.13) ${(quizIdx / quizFragen.length) * 100}%)`, borderRadius: 4, margin: "8px 16px 4px" }} />
        <div style={{ padding: "6px 18px 0", display: "flex", justifyContent: "space-between" }}>
          <div style={{ fontSize: 11, color: GOLD, opacity: 0.65 }}>Frage {quizIdx + 1} von {quizFragen.length}</div>
          <div style={{ fontSize: 11, color: CREAM, opacity: 0.38 }}>{quizScore} Punkte</div>
        </div>
        <div style={S.card}><div style={{ fontSize: 15, color: CREAM, lineHeight: 1.65 }}>{q.q}</div></div>
        <div style={{ padding: "4px 16px" }}>
          {q.options.map((opt, i) => {
            let bg = "rgba(255,255,255,0.03)", border = "rgba(201,160,86,0.22)";
            if (selectedAnswer !== null) {
              if (i === q.correct) { bg = "rgba(74,155,74,0.16)"; border = "#4A9B4A"; }
              else if (i === selectedAnswer) { bg = "rgba(123,45,66,0.18)"; border = BURGUNDY; }
            }
            return (
              <button key={i} onClick={() => handleAnswer(i)}
                style={{ width: "100%", padding: "12px 17px", borderRadius: 12, border: `1px solid ${border}`, background: bg, color: CREAM, fontFamily: "inherit", fontSize: 13, cursor: "pointer", textAlign: "left", marginBottom: 8, transition: "all 0.3s", display: "flex", gap: 10 }}>
                <span style={{ color: GOLD, fontWeight: 700, minWidth: 18 }}>{["A","B","C","D"][i]}.</span>{opt}
              </button>
            );
          })}
        </div>
        {showErkl && (
          <div style={{ ...S.card, background: "rgba(201,160,86,0.07)", border: "1px solid rgba(201,160,86,0.28)" }}>
            <div style={{ fontSize: 11, color: GOLD, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>
              {selectedAnswer === q.correct ? "✓ Richtig!" : "✕ Nicht ganz"}
            </div>
            <div style={{ fontSize: 13, color: CREAM, lineHeight: 1.72, opacity: 0.83 }}>{q.erkl}</div>
            <div style={{ textAlign: "center", marginTop: 13 }}>
              <button style={S.btn()} onClick={nextQuestion}>{quizIdx + 1 >= quizFragen.length ? "Auswertung" : "Nächste Frage →"}</button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderInnehalten = () => (
    <div style={{ ...S.page, textAlign: "center" }}>
      <div style={{ padding: "18px 24px 8px", fontSize: 13, color: CREAM, opacity: 0.62, lineHeight: 1.75 }}>
        Nehmen Sie einen Moment der Stille.<br />Empfangen Sie ein Wort aus dem Bilderhimmel.
      </div>
      <div style={S.goldLine} />
      {meditPhase === 0 && (
        <div style={{ padding: "24px 24px 18px" }}>
          <div style={{ fontSize: 50, marginBottom: 22, animation: "glow 3s ease-in-out infinite", color: GOLD }}>☽</div>
          <div style={{ fontSize: 14, color: CREAM, opacity: 0.62, lineHeight: 1.82, marginBottom: 28 }}>
            Schliessen Sie kurz die Augen.<br />Atmen Sie tief ein.<br />Dann tippen Sie – der Himmel spricht.
          </div>
          <button style={S.btn()} onClick={() => { setMeditWord(meditWorte[Math.floor(Math.random() * meditWorte.length)]); setMeditPhase(1); }}>
            Mein Wort empfangen
          </button>
        </div>
      )}
      {meditPhase === 1 && (
        <div style={{ padding: "44px 24px", animation: "fadeUp 0.8s ease" }}>
          <div style={{ fontSize: 60, color: GOLD, animation: "pulse 0.7s ease infinite" }}>✦</div>
          <div style={{ fontSize: 11, color: CREAM, opacity: 0.38, marginTop: 14, letterSpacing: 4, textTransform: "uppercase" }}>Ihr Wort erscheint …</div>
        </div>
      )}
      {meditPhase === 2 && meditWord && (
        <div style={{ padding: "18px 24px", animation: "fadeUp 1.2s ease" }}>
          <div style={{ width: 126, height: 126, borderRadius: "50%", background: `radial-gradient(${meditWord.farbe}95, ${meditWord.farbe}20)`, border: `2px solid ${meditWord.farbe}80`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px", fontSize: 42, boxShadow: `0 0 55px ${meditWord.farbe}40`, color: CREAM }}>
            {meditWord.symbol}
          </div>
          <div style={{ fontSize: 36, color: GOLD, letterSpacing: 5, marginBottom: 8 }}>{meditWord.wort}</div>
          <div style={S.goldLine} />
          <div style={{ fontSize: 13, color: CREAM, opacity: 0.62, lineHeight: 1.82, marginBottom: 26, padding: "0 10px" }}>
            Tragen Sie dieses Wort mit sich durch die Kapelle.<br />Was zeigen Ihnen die 324 Tafeln dazu?
          </div>
          <button style={S.btn("outline")} onClick={() => setMeditPhase(0)}>Ein neues Wort empfangen</button>
        </div>
      )}
      <div style={S.card}>
        <div style={{ fontSize: 11, color: GOLD, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Zahlenmystik</div>
        <div style={{ fontSize: 13, color: CREAM, opacity: 0.8, lineHeight: 1.78 }}>
          Die 324 Tafeln sind kein Zufall: 3+2+4 = <strong style={{ color: GOLD }}>9</strong> = 3×3. Die Zahl der Trinität. Alles im Bilderhimmel ist theologisch durchdacht – bis in die letzte Ziffer. <em style={{ opacity: 0.6 }}>NESCIO TERMINUM – Ich kenne keine Grenzen.</em>
        </div>
      </div>
    </div>
  );

  return (
    <div style={S.app}>
      <style>{css}</style>
      <div style={S.header}>
        <div style={{ fontSize: 19, color: GOLD, fontWeight: 400, letterSpacing: 1 }}>✦ Bilderhimmel Hergiswald</div>
        <div style={{ fontSize: 10, color: CREAM, opacity: 0.38, letterSpacing: 3, textTransform: "uppercase", marginTop: 2 }}>Wallfahrtskirche · Pilatus · 789 m ü. M.</div>
      </div>
      <div style={{ maxHeight: "calc(100vh - 110px)", overflowY: "auto" }}>
        {screen === "home" && renderHome()}
        {screen === "embleme" && renderEmbleme()}
        {screen === "audio" && renderAudio()}
        {screen === "quiz" && renderQuiz()}
        {screen === "innehalten" && renderInnehalten()}
      </div>
      <nav style={S.nav}>
        {tabs.map(t => (
          <button key={t.id} style={S.navBtn(screen === t.id)} onClick={() => setScreen(t.id)}>
            <span style={{ fontSize: 19 }}>{t.icon}</span>{t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
