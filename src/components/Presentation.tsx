"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { addons, cast, moments, requirements, roadmap, scenes, songs, type L } from "@/lib/gyansurya";
import { site } from "@/lib/site";

type Lang = "mr" | "en";

const IMG = "/images/gyansurya";
const NOTE: L = {
  mr: "AI द्वारे तयार केलेले संकल्पना-चित्र. केवळ कल्पना स्पष्ट करण्यासाठी.",
  en: "AI-generated concept visualisation, for illustration only.",
};

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="gs-kicker">{children}</p>;
}

function Title({ children }: { children: React.ReactNode }) {
  return <h2 className="gs-title">{children}</h2>;
}

function Photo({ src, caption, lang, className = "" }: { src: string; caption?: L; lang: Lang; className?: string }) {
  return (
    <figure className={`gs-photo ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${IMG}/${src}`} alt={caption ? caption[lang] : ""} />
      {caption && <figcaption>{caption[lang]}</figcaption>}
    </figure>
  );
}

function FullImage({
  src,
  kicker,
  title,
  text,
  lang,
}: {
  src: string;
  kicker: L;
  title: L;
  text: L;
  lang: Lang;
}) {
  return (
    <div className="gs-full" style={{ backgroundImage: `url(${IMG}/${src})` }}>
      <div className="gs-full-shade" />
      <div className="gs-full-copy">
        <Kicker>{kicker[lang]}</Kicker>
        <h2 className="gs-title">{title[lang]}</h2>
        <p className="gs-lead">{text[lang]}</p>
        <p className="gs-note">{NOTE[lang]}</p>
      </div>
    </div>
  );
}

export function Presentation() {
  const [i, setI] = useState(0);
  const [lang, setLang] = useState<Lang>("mr");
  const [fs, setFs] = useState(false);
  const [started, setStarted] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);

  const slides = useMemo<React.ReactNode[]>(
    () => [
      // 1. Cover
      <div key="cover" className="gs-full gs-cover" style={{ backgroundImage: `url(${IMG}/gateway.jpg)` }}>
        <div className="gs-full-shade gs-cover-shade" />
        <div className="gs-cover-copy">
          <p className="gs-brand">INDOSTAGE</p>
          <p className="gs-kicker">
            {lang === "mr" ? "इंडोस्टेज सादर करत आहे" : "IndoStage presents"}
          </p>
          <h1 className="gs-hero">{lang === "mr" ? "ज्ञानसूर्य" : "Gyansurya"}</h1>
          <p className="gs-sub">
            {lang === "mr"
              ? "डॉ. बाबासाहेब आंबेडकर यांच्या जीवनावर भव्य नृत्यनाट्य"
              : "A grand dance-drama on the life of Dr. Babasaheb Ambedkar"}
          </p>
          <p className="gs-meta">
            {lang === "mr" ? "९० मिनिटे · सुमारे १२० कलाकार · लाईव्ह संगीत" : "90 minutes · about 120 artists · live music"}
          </p>
          <button className="gs-start" onClick={() => setI(1)}>
            {lang === "mr" ? "सादरीकरण सुरू करा" : "Begin presentation"} →
          </button>
        </div>
      </div>,

      // 2. Concept
      <div key="concept" className="gs-split">
        <div className="gs-pane">
          <Kicker>{lang === "mr" ? "संकल्पना" : "The concept"}</Kicker>
          <Title>{lang === "mr" ? "“मी भारताचे संविधान बोलतेय.”" : "“I am the Constitution of India.”"}</Title>
          <p className="gs-lead">
            {lang === "mr"
              ? "संविधान स्वतः सूत्रधार बनून आपल्या शिल्पकाराची कहाणी प्रेक्षकांना सांगते. १९४९ मध्ये माझा जन्म झाला, पण माझ्या निर्मात्याचा प्रवास खूप आधी सुरू झाला होता."
              : "The Constitution itself narrates the story of its architect. “I was born in 1949, but the journey of my maker began long before.”"}
          </p>
          <ul className="gs-list">
            <li>{lang === "mr" ? "फक्त दुःख नाही: जिद्द, ज्ञान, संघर्ष आणि विजयाचा उत्सव" : "Not only pain, but resolve, knowledge, struggle and the celebration of victory"}</li>
            <li>{lang === "mr" ? "नृत्य, नाट्य, मराठी रॅप, पोवाडा आणि लाईव्ह संगीताचा संगम" : "Dance, drama, Marathi rap, powada and live music together"}</li>
            <li>{lang === "mr" ? "भव्य LED दृश्ये आणि खास सेट्स" : "Spectacular LED visuals and special sets"}</li>
            <li>{lang === "mr" ? "संपूर्ण प्रेक्षकांचा सहभाग: उद्देशिकेचे सामूहिक वाचन" : "The whole audience takes part: a collective reading of the Preamble"}</li>
          </ul>
        </div>
        <Photo src="book.jpg" caption={NOTE} lang={lang} className="gs-pane-photo" />
      </div>,

      // 3. At a glance
      <div key="glance" className="gs-center">
        <Kicker>{lang === "mr" ? "एका नजरेत" : "At a glance"}</Kicker>
        <Title>{lang === "mr" ? "सोहळा, केवळ शो नव्हे" : "An experience, not just a show"}</Title>
        <div className="gs-stats">
          {[
            { n: "90", l: { mr: "मिनिटे", en: "minutes" } },
            { n: "9", l: { mr: "प्रसंग", en: "scenes" } },
            { n: "9", l: { mr: "मूळ गाणी", en: "original songs" } },
            { n: "~120", l: { mr: "कलाकार मंचावर", en: "artists on stage" } },
            { n: "20 ft", l: { mr: "संविधानाचे पुस्तक", en: "Constitution set piece" } },
            { n: "1000s", l: { mr: "प्रेक्षक", en: "in the audience" } },
          ].map((s) => (
            <div key={s.l.en} className="gs-stat">
              <b>{s.n}</b>
              <span>{s.l[lang]}</span>
            </div>
          ))}
        </div>
        <p className="gs-lead gs-narrow">
          {lang === "mr"
            ? "१४ एप्रिल, भीमजयंतीच्या निमित्ताने. मराठी भाषेत, देशभरातील प्रेक्षकांसाठी."
            : "Created for 14 April, Bhim Jayanti. Performed in Marathi, for audiences across India."}
        </p>
      </div>,

      // 4. Nine scenes
      <div key="scenes" className="gs-center gs-wide">
        <Kicker>{lang === "mr" ? "९० मिनिटांचा प्रवास" : "The 90-minute journey"}</Kicker>
        <Title>{lang === "mr" ? "नऊ प्रसंग" : "Nine scenes"}</Title>
        <div className="gs-grid3">
          {scenes.map((s) => (
            <div key={s.n} className="gs-card">
              <div className="gs-card-top">
                <span className="gs-num">{s.n}</span>
                <span className="gs-time">
                  {s.time} {lang === "mr" ? "मि." : "min"}
                </span>
              </div>
              <h3>{s.title[lang]}</h3>
              <p>{s.text[lang]}</p>
            </div>
          ))}
        </div>
      </div>,

      // 5. Signature moments
      <div key="moments" className="gs-center gs-wide">
        <Kicker>{lang === "mr" ? "अविस्मरणीय क्षण" : "Unforgettable moments"}</Kicker>
        <Title>{lang === "mr" ? "प्रेक्षकांच्या मनात राहणारे सहा क्षण" : "Six moments the audience will carry home"}</Title>
        <div className="gs-grid3">
          {moments.map((m) => (
            <div key={m.title.en} className="gs-card gs-card-moment">
              <span className="gs-icon">{m.icon}</span>
              <h3>{m.title[lang]}</h3>
              <p>{m.text[lang]}</p>
            </div>
          ))}
        </div>
      </div>,

      // 6. Scene visuals
      <div key="visuals" className="gs-center gs-wide">
        <Kicker>{lang === "mr" ? "दृश्य कल्पना" : "Scene visualisation"}</Kicker>
        <Title>{lang === "mr" ? "मंचावर असे दिसेल" : "How it will look on stage"}</Title>
        <div className="gs-grid2">
          <Photo src="water.jpg" lang={lang} caption={{ mr: "प्रसंग ४: चवदार तळे आणि पाण्याचा पडदा", en: "Scene 4: Chavdar Tale and the water curtain" }} />
          <Photo src="lotus.jpg" lang={lang} caption={{ mr: "प्रसंग ८: धम्मदीक्षा, कमळ रचना", en: "Scene 8: Dhamma Diksha, the lotus formation" }} />
        </div>
        <p className="gs-note">{NOTE[lang]}</p>
      </div>,

      // 7. Gateway
      <FullImage
        key="gateway"
        src="gateway.jpg"
        lang={lang}
        kicker={{ mr: "प्रस्तावित स्थळ १", en: "Proposed venue 1" }}
        title={{ mr: "गेटवे ऑफ इंडिया, मुंबई", en: "Gateway of India, Mumbai" }}
        text={{
          mr: "१९१३ मध्ये ज्या बंदरातून तरुण भीमराव ज्ञानासाठी निघाले, त्याच समुद्रासमोर. मागचा खरा समुद्रच सेटचा भाग बनतो.",
          en: "Before the very harbour from which a young Bhimrao sailed in 1913 in pursuit of knowledge. The real sea behind becomes part of the set.",
        }}
      />,

      // 8. Beyond the stage
      <div key="beyond" className="gs-split gs-split-rev">
        <div className="gs-pane">
          <Kicker>{lang === "mr" ? "पर्यायी थर · परवानगीवर अवलंबून" : "Optional layers · subject to permission"}</Kicker>
          <Title>{lang === "mr" ? "मंचाच्या पलीकडे" : "Beyond the stage"}</Title>
          <ul className="gs-list gs-list-rich">
            {addons.map((a) => (
              <li key={a.title.en}>
                <b>{a.title[lang]}</b>
                <span>{a.text[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="gs-stack">
          <Photo src="projection.jpg" lang={lang} caption={{ mr: "प्रोजेक्शन मॅपिंग", en: "Projection mapping" }} />
          <Photo src="drone.jpg" lang={lang} caption={{ mr: "ड्रोन शो", en: "Drone show" }} />
        </div>
      </div>,

      // 9. India Gate
      <FullImage
        key="indiagate"
        src="indiagate.jpg"
        lang={lang}
        kicker={{ mr: "प्रस्तावित स्थळ २", en: "Proposed venue 2" }}
        title={{ mr: "इंडिया गेट, नवी दिल्ली", en: "India Gate, New Delhi" }}
        text={{
          mr: "राष्ट्रीय राजधानीत, संविधानाच्या शिल्पकाराला राष्ट्राची मानवंदना. लाखो प्रेक्षक, देशभरातील प्रक्षेपण.",
          en: "In the national capital, a nation's tribute to the architect of its Constitution, with a nationwide broadcast.",
        }}
      />,

      // 10. Jio World
      <FullImage
        key="jio"
        src="jio.jpg"
        lang={lang}
        kicker={{ mr: "प्रस्तावित स्थळ ३ · बंदिस्त सभागृह", en: "Proposed venue 3 · indoor" }}
        title={{ mr: "जिओ वर्ल्ड कन्व्हेन्शन सेंटर, मुंबई", en: "Jio World Convention Centre, Mumbai" }}
        text={{
          mr: "हवामानाची चिंता नाही, उत्तम ध्वनी आणि प्रकाश. मान्यवर आणि कुटुंबांसाठी आदर्श. प्रयोग इथे तसाच सादर होतो.",
          en: "Weather-proof, with superb acoustics and lighting. Ideal for dignitaries and families. The same production, scaled to the hall.",
        }}
      />,

      // 11. Music
      <div key="music" className="gs-center gs-wide">
        <Kicker>{lang === "mr" ? "संगीत" : "The music"}</Kicker>
        <Title>{lang === "mr" ? "नऊ गाणी, लाईव्ह बँडसह" : "Nine songs, with a live band"}</Title>
        <div className="gs-songs">
          {songs.map((s) => (
            <div key={s.n} className="gs-song">
              <span className="gs-num">{s.n}</span>
              <b>{s.title[lang]}</b>
              <em>{s.style[lang]}</em>
            </div>
          ))}
        </div>
        <p className="gs-lead gs-narrow">
          {lang === "mr"
            ? "बहुतांश मूळ गाणी, आणि भीमगीताचे नवे रूप. १२ वादकांचा फ्युजन बँड आणि ३० आवाजांचा कोरस."
            : "Mostly original compositions plus a reimagined Bhimgeet, performed by a 12-piece fusion band and a 30-voice chorus."}
        </p>
      </div>,

      // 12. Cast
      <div key="cast" className="gs-center">
        <Kicker>{lang === "mr" ? "कलाकार आणि टीम" : "Cast & team"}</Kicker>
        <Title>{lang === "mr" ? "मंचावर सुमारे १२० कलाकार" : "About 120 artists on stage"}</Title>
        <div className="gs-stats">
          {cast.map((c) => (
            <div key={c.label.en} className="gs-stat">
              <b>{c.n}</b>
              <span>{c.label[lang]}</span>
            </div>
          ))}
        </div>
        <p className="gs-lead gs-narrow">
          {lang === "mr"
            ? "सूत्रधार: प्रज्ञा काळे. सोबत स्वतंत्र दिग्दर्शक, लेखक, गीतकार, संगीत दिग्दर्शक, नृत्यदिग्दर्शक, वेशभूषाकार, प्रकाशयोजनाकार आणि ४० जणांची निर्मिती टीम."
            : "Narrator: Pradnya Kale. Supported by a dedicated director, writer, lyricist, music director, choreographers, costume and lighting designers and a production crew of about 40."}
        </p>
      </div>,

      // 13. Requirements
      <div key="req" className="gs-center gs-wide">
        <Kicker>{lang === "mr" ? "सहकार्य" : "Partnership"}</Kicker>
        <Title>{lang === "mr" ? "कोण काय करेल" : "Who does what"}</Title>
        <div className="gs-grid2">
          {requirements.map((r) => (
            <div key={r.who.en} className="gs-card gs-card-big">
              <h3>{r.who[lang]}</h3>
              <ul className="gs-list">
                {r.items.map((it) => (
                  <li key={it.en}>{it[lang]}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>,

      // 14. Roadmap
      <div key="road" className="gs-center gs-wide">
        <Kicker>{lang === "mr" ? "वाटचाल" : "Roadmap"}</Kicker>
        <Title>{lang === "mr" ? "मान्यतेपासून प्रयोगापर्यंत" : "From approval to opening night"}</Title>
        <div className="gs-road">
          {roadmap.map((r) => (
            <div key={r.step} className="gs-road-step">
              <span className="gs-road-n">{r.step}</span>
              <h3>{r.title[lang]}</h3>
              <p>{r.text[lang]}</p>
            </div>
          ))}
        </div>
      </div>,

      // 15. Close
      <div key="close" className="gs-full gs-cover" style={{ backgroundImage: `url(${IMG}/gateway.jpg)` }}>
        <div className="gs-full-shade gs-cover-shade" />
        <div className="gs-cover-copy">
          <h1 className="gs-hero gs-hero-sm">{lang === "mr" ? "शिका. संघटित व्हा. संघर्ष करा." : "Educate. Agitate. Organise."}</h1>
          <p className="gs-sub">
            {lang === "mr"
              ? "चला, संविधानाच्या शिल्पकाराला एक अविस्मरणीय मानवंदना देऊया."
              : "Let us give the architect of the Constitution a tribute no one forgets."}
          </p>
          <p className="gs-meta">
            {site.legalName} · {site.founder}
            <br />
            {site.email} · {site.phone}
          </p>
          <p className="gs-jai">{lang === "mr" ? "जय भीम" : "Jai Bhim"}</p>
        </div>
      </div>,
    ],
    [lang],
  );

  const total = slides.length;
  const go = useCallback((n: number) => setI((c) => Math.max(0, Math.min(total - 1, typeof n === "number" ? n : c))), [total]);
  const next = useCallback(() => setI((c) => Math.min(total - 1, c + 1)), [total]);
  const prev = useCallback(() => setI((c) => Math.max(0, c - 1)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        next();
      } else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(total - 1);
      else if (e.key.toLowerCase() === "f") toggleFs();
      else if (e.key.toLowerCase() === "l") setLang((l) => (l === "mr" ? "en" : "mr"));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, total]);

  useEffect(() => {
    const onFs = () => setFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  function toggleFs() {
    if (document.fullscreenElement) document.exitFullscreen();
    else root.current?.requestFullscreen?.();
  }

  const onStart = () => {
    setStarted(true);
    root.current?.focus();
  };

  return (
    <div
      ref={root}
      tabIndex={-1}
      className="gs-root"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touch.current = null;
      }}
    >
      <style>{css}</style>

      {!started && (
        <div className="gs-gate">
          <p className="gs-brand">INDOSTAGE</p>
          <h1 className="gs-hero">{lang === "mr" ? "ज्ञानसूर्य" : "Gyansurya"}</h1>
          <p className="gs-sub">
            {lang === "mr" ? "सादरीकरण" : "Presentation"}
          </p>
          <div className="gs-gate-row">
            <button className="gs-start" onClick={onStart}>
              {lang === "mr" ? "सादरीकरण उघडा" : "Open presentation"} →
            </button>
            <button
              className="gs-start gs-ghost"
              onClick={() => {
                onStart();
                toggleFs();
              }}
            >
              {lang === "mr" ? "पूर्ण स्क्रीन" : "Full screen"}
            </button>
          </div>
          <button className="gs-lang gs-lang-gate" onClick={() => setLang((l) => (l === "mr" ? "en" : "mr"))}>
            {lang === "mr" ? "English" : "मराठी"}
          </button>
        </div>
      )}

      {started && (
        <>
          <div key={`${i}-${lang}`} className="gs-slide">
            {slides[i]}
          </div>

          <div className="gs-chrome">
            <div className="gs-bar" style={{ width: `${((i + 1) / total) * 100}%` }} />
            <div className="gs-ctl">
              <button onClick={prev} disabled={i === 0} aria-label="Previous">
                ←
              </button>
              <span>
                {i + 1} / {total}
              </span>
              <button onClick={next} disabled={i === total - 1} aria-label="Next">
                →
              </button>
              <button className="gs-lang" onClick={() => setLang((l) => (l === "mr" ? "en" : "mr"))}>
                {lang === "mr" ? "EN" : "मरा"}
              </button>
              <button onClick={toggleFs} aria-label="Full screen">
                {fs ? "⤡" : "⤢"}
              </button>
            </div>
            <div className="gs-dots">
              {slides.map((_, n) => (
                <button key={n} className={n === i ? "on" : ""} onClick={() => go(n)} aria-label={`Slide ${n + 1}`} />
              ))}
            </div>
          </div>
          <button className="gs-hit gs-hit-l" onClick={prev} aria-label="Previous slide" tabIndex={-1} />
          <button className="gs-hit gs-hit-r" onClick={next} aria-label="Next slide" tabIndex={-1} />
        </>
      )}
    </div>
  );
}

const css = `
.gs-root{position:fixed;inset:0;z-index:2000;background:#050d1f;color:#f4efe4;font-family:var(--font-sans),"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif;overflow:hidden;outline:none}
.gs-root *{box-sizing:border-box}
.gs-slide{position:absolute;inset:0;animation:gsIn .6s ease both}
@keyframes gsIn{from{opacity:0;transform:scale(1.015)}to{opacity:1;transform:none}}
.gs-brand{letter-spacing:.5em;font-size:.8rem;color:#f1d79b;font-weight:700}
.gs-kicker{letter-spacing:.22em;text-transform:uppercase;font-size:.78rem;color:#f1d79b;font-weight:700;margin-bottom:.9rem}
.gs-title{font-family:var(--font-display),"Noto Serif Devanagari","Nirmala UI",Georgia,serif;font-weight:600;font-size:clamp(1.9rem,4.2vw,3.6rem);line-height:1.12;color:#fff;margin-bottom:1.3rem}
.gs-hero{font-family:var(--font-display),"Noto Serif Devanagari","Nirmala UI",Georgia,serif;font-weight:600;font-size:clamp(3.2rem,10vw,9rem);line-height:1;color:#fff;margin:.4rem 0 1rem;text-shadow:0 4px 40px rgba(0,0,0,.5)}
.gs-hero-sm{font-size:clamp(2rem,6vw,5rem)}
.gs-sub{font-size:clamp(1.05rem,2vw,1.6rem);color:#e6ecfa;max-width:46rem;line-height:1.5}
.gs-meta{margin-top:1.4rem;color:#f1d79b;font-size:clamp(.9rem,1.3vw,1.1rem);line-height:1.7}
.gs-lead{font-size:clamp(1rem,1.6vw,1.3rem);line-height:1.7;color:#dbe4f5}
.gs-narrow{max-width:50rem;margin:1.6rem auto 0;text-align:center}
.gs-note{margin-top:1rem;font-size:.72rem;letter-spacing:.04em;color:#9db0d4;font-style:italic;text-align:center}
.gs-full{position:absolute;inset:0;background-size:cover;background-position:center;display:flex;align-items:flex-end}
.gs-full-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,13,31,.1) 30%,rgba(5,13,31,.92) 100%)}
.gs-full-copy{position:relative;padding:0 clamp(1.5rem,6vw,6rem) clamp(4.5rem,9vh,6rem);max-width:60rem}
.gs-full-copy .gs-note{text-align:left}
.gs-cover{align-items:center;justify-content:center;text-align:center}
.gs-cover-shade{background:radial-gradient(ellipse at center,rgba(5,13,31,.55),rgba(5,13,31,.88))}
.gs-cover-copy{position:relative;padding:2rem;display:flex;flex-direction:column;align-items:center}
.gs-jai{margin-top:2rem;font-family:var(--font-display),"Noto Serif Devanagari","Nirmala UI",serif;font-size:clamp(1.6rem,3vw,2.6rem);color:#f1d79b}
.gs-start{margin-top:2rem;background:#f1d79b;color:#0f2a5c;border:0;border-radius:999px;padding:.95rem 2.2rem;font-weight:800;font-size:1rem;letter-spacing:.04em;cursor:pointer;transition:transform .2s,box-shadow .2s}
.gs-start:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(241,215,154,.3)}
.gs-ghost{background:transparent;color:#f1d79b;border:1.5px solid #f1d79b}
.gs-gate{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:2rem;background:radial-gradient(120% 80% at 50% 0%,#2a5bb5 0%,#0f2a5c 55%,#050d1f 100%)}
.gs-gate-row{display:flex;gap:1rem;flex-wrap:wrap;justify-content:center}
.gs-lang-gate{position:absolute;top:1.2rem;right:1.2rem}
.gs-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:4rem clamp(1.5rem,5vw,5rem) 5rem;background:radial-gradient(100% 70% at 50% 0%,#15387a 0%,#0b1f4a 55%,#050d1f 100%);overflow-y:auto}
.gs-wide{padding:3rem clamp(1.2rem,3vw,3rem) 4rem}
.gs-split{position:absolute;inset:0;display:grid;grid-template-columns:1.05fr 1fr;background:radial-gradient(100% 70% at 0% 0%,#15387a 0%,#0b1f4a 55%,#050d1f 100%)}
.gs-split-rev{grid-template-columns:1fr 1.05fr}
.gs-pane{padding:clamp(2rem,5vw,5rem);display:flex;flex-direction:column;justify-content:center;overflow-y:auto}
.gs-pane-photo{margin:clamp(1rem,3vw,3rem);align-self:center}
.gs-stack{display:flex;flex-direction:column;gap:1rem;padding:clamp(1rem,2.5vw,2.5rem);justify-content:center}
.gs-photo{position:relative;margin:0;border-radius:14px;overflow:hidden;border:1px solid rgba(241,215,154,.3);box-shadow:0 20px 60px rgba(0,0,0,.45);background:#0b1f4a}
.gs-photo img{display:block;width:100%;height:auto;max-height:calc(100vh - 11rem);object-fit:cover}
.gs-stack .gs-photo img{max-height:calc(50vh - 4rem)}
.gs-photo figcaption{position:absolute;left:0;right:0;bottom:0;padding:1.4rem 1rem .7rem;background:linear-gradient(transparent,rgba(5,13,31,.9));font-size:.85rem;color:#f1d79b;text-align:left}
.gs-list{list-style:none;padding:0;margin:1.4rem 0 0;display:grid;gap:.85rem;text-align:left}
.gs-list li{position:relative;padding-left:1.5rem;font-size:clamp(.95rem,1.4vw,1.15rem);line-height:1.55;color:#e4ebfa}
.gs-list li::before{content:"";position:absolute;left:0;top:.6em;width:.6rem;height:.6rem;border-radius:50%;background:#f1d79b}
.gs-list-rich li b{display:block;color:#fff;font-size:1.05em}
.gs-list-rich li span{color:#b9c8e6;font-size:.92em}
.gs-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;margin-top:1.2rem;width:min(100%,56rem)}
.gs-stat{border:1px solid rgba(241,215,154,.3);border-radius:16px;padding:1.4rem .8rem;background:rgba(255,255,255,.04)}
.gs-stat b{display:block;font-family:var(--font-display),"Noto Serif Devanagari","Nirmala UI",serif;font-size:clamp(2rem,4.5vw,3.6rem);color:#f1d79b;line-height:1}
.gs-stat span{display:block;margin-top:.5rem;font-size:.95rem;color:#dbe4f5}
.gs-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.9rem;width:100%;max-width:78rem;margin-top:.4rem}
.gs-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;width:100%;max-width:78rem;margin-top:.4rem}
.gs-card{text-align:left;border:1px solid rgba(241,215,154,.22);border-radius:14px;padding:1rem 1.1rem;background:rgba(255,255,255,.045)}
.gs-card h3{font-size:clamp(1rem,1.5vw,1.25rem);color:#fff;font-weight:700;margin:.2rem 0 .35rem}
.gs-card p{font-size:clamp(.78rem,1.05vw,.92rem);line-height:1.55;color:#c8d5ee}
.gs-card-top{display:flex;justify-content:space-between;align-items:center}
.gs-num{display:inline-grid;place-items:center;width:1.9rem;height:1.9rem;border-radius:50%;background:#f1d79b;color:#0f2a5c;font-weight:800;font-size:.9rem;flex:none}
.gs-time{font-size:.72rem;color:#f1d79b;letter-spacing:.05em}
.gs-icon{font-size:1.8rem}
.gs-card-moment{padding:1.3rem 1.2rem}
.gs-card-big{padding:1.6rem}
.gs-card-big h3{color:#f1d79b;font-size:1.3rem;margin-bottom:.4rem}
.gs-songs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.7rem;width:100%;max-width:70rem;margin-top:.4rem}
.gs-song{display:grid;grid-template-columns:auto 1fr;column-gap:.7rem;align-items:center;text-align:left;border:1px solid rgba(241,215,154,.22);border-radius:12px;padding:.75rem .9rem;background:rgba(255,255,255,.045)}
.gs-song b{color:#fff;font-size:.98rem}
.gs-song em{grid-column:2;color:#f1d79b;font-size:.76rem;font-style:normal}
.gs-road{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.9rem;width:100%;max-width:78rem;margin-top:1.2rem;position:relative}
.gs-road-step{text-align:left;border-top:3px solid #f1d79b;padding:1rem .2rem 0}
.gs-road-n{font-family:var(--font-display),"Noto Serif Devanagari","Nirmala UI",serif;font-size:2.4rem;color:#f1d79b;line-height:1}
.gs-road-step h3{color:#fff;font-size:1.1rem;margin:.5rem 0 .3rem}
.gs-road-step p{color:#c8d5ee;font-size:.9rem;line-height:1.5}
.gs-chrome{position:absolute;left:0;right:0;bottom:0;z-index:5;pointer-events:none}
.gs-bar{height:3px;background:#f1d79b;transition:width .4s}
.gs-ctl{position:absolute;right:1rem;bottom:1rem;display:flex;gap:.4rem;align-items:center;pointer-events:auto;background:rgba(5,13,31,.7);backdrop-filter:blur(8px);border:1px solid rgba(241,215,154,.25);border-radius:999px;padding:.3rem .5rem;color:#f1d79b;font-size:.8rem}
.gs-ctl button{background:none;border:0;color:#f1d79b;font-size:1.05rem;width:2rem;height:2rem;border-radius:50%;cursor:pointer}
.gs-ctl button:hover:not(:disabled){background:rgba(241,215,154,.15)}
.gs-ctl button:disabled{opacity:.3;cursor:default}
.gs-lang{border:1px solid rgba(241,215,154,.5)!important;border-radius:999px!important;width:auto!important;padding:0 .7rem;font-size:.8rem!important;font-weight:700;color:#f1d79b;background:rgba(5,13,31,.6)}
.gs-dots{position:absolute;left:1rem;bottom:1.3rem;display:flex;gap:.35rem;pointer-events:auto}
.gs-dots button{width:.5rem;height:.5rem;border-radius:50%;border:0;background:rgba(255,255,255,.3);padding:0;cursor:pointer}
.gs-dots button.on{background:#f1d79b;transform:scale(1.4)}
.gs-hit{position:absolute;top:12%;bottom:12%;width:12%;background:none;border:0;z-index:3;cursor:pointer}
.gs-hit-l{left:0}.gs-hit-r{right:0}
@media (max-width:900px){
 .gs-split,.gs-split-rev{grid-template-columns:1fr;grid-template-rows:auto 1fr;overflow-y:auto}
 .gs-grid3,.gs-songs{grid-template-columns:repeat(2,minmax(0,1fr))}
 .gs-grid2{grid-template-columns:1fr}
 .gs-road{grid-template-columns:1fr 1fr}
 .gs-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
 .gs-dots{display:none}
 .gs-center{justify-content:flex-start;padding-top:3rem}
}
@media (max-width:560px){.gs-grid3,.gs-songs{grid-template-columns:1fr}}
`;
