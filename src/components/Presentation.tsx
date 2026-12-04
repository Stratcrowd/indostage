"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  addons,
  cast,
  hotspots,
  impact,
  moments,
  requirements,
  roadmap,
  scenes,
  songs,
  type IconName,
  type L,
} from "@/lib/gyansurya";
import { site } from "@/lib/site";

type Lang = "mr" | "en";
const IMG = "/images/gyansurya";
const NOTE: L = {
  mr: "AI द्वारे तयार केलेले संकल्पना-चित्र. केवळ कल्पना स्पष्ट करण्यासाठी.",
  en: "AI-generated concept visualisation, for illustration only.",
};

/* ---------- small building blocks ---------- */

// Staggered reveal: children animate in one after another (see .rv in presentation.css).
const d = (n: number) => ({ "--d": n }) as CSSProperties;

function Kicker({ children, n = 0 }: { children: ReactNode; n?: number }) {
  return (
    <p className="gs-kicker rv" style={d(n)}>
      <span className="gs-kicker-line" />
      {children}
      <span className="gs-kicker-line" />
    </p>
  );
}

function Title({ children, n = 1 }: { children: ReactNode; n?: number }) {
  return (
    <h2 className="gs-title rv" style={d(n)}>
      {children}
    </h2>
  );
}

function Count({ value }: { value: string }) {
  // Counts the numeric part up from 0; keeps any prefix/suffix ("~120", "20 ft", "1000s").
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!m) return;
    const target = Number(m[2]);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const start = setTimeout(() => (raf = requestAnimationFrame(tick)), 450);
    return () => {
      clearTimeout(start);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  if (!m) return <>{value}</>;
  return (
    <>
      {m[1]}
      {n}
      {m[3]}
    </>
  );
}

function Icon({ name }: { name: IconName }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 48 48" className="gs-svgicon" aria-hidden>
      {name === "lamp" && (
        <g {...common}>
          <path className="gs-flame" d="M24 6c3 4.5 5 7.5 5 10.5a5 5 0 0 1-10 0C19 13.5 21 10.5 24 6Z" fill="currentColor" fillOpacity=".25" />
          <path d="M8 26c3 6 9 9 16 9s13-3 16-9H8Z" />
          <path d="M18 40h12M24 35v5" />
        </g>
      )}
      {name === "lift" && (
        <g {...common}>
          <path d="M10 40h28M14 40V30h20v10" />
          <path className="gs-rise" d="M24 26V8M17 15l7-7 7 7" />
          <path d="M14 34h20" opacity=".5" />
        </g>
      )}
      {name === "water" && (
        <g {...common}>
          <path className="gs-drop" d="M14 8c2 3 3.5 5 3.5 7a3.5 3.5 0 0 1-7 0c0-2 1.5-4 3.5-7Z" />
          <path className="gs-drop gs-drop2" d="M34 6c2 3 3.5 5 3.5 7a3.5 3.5 0 0 1-7 0c0-2 1.5-4 3.5-7Z" />
          <path className="gs-drop gs-drop3" d="M24 14c2.5 3.5 4 6 4 8.5a4 4 0 0 1-8 0c0-2.5 1.5-5 4-8.5Z" />
          <path d="M6 36c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2 3 2 6 2M6 42c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2 3 2 6 2" />
        </g>
      )}
      {name === "book" && (
        <g {...common}>
          <path d="M24 12c-4-3-10-4-16-3v27c6-1 12 0 16 3 4-3 10-4 16-3V9c-6-1-12 0-16 3Z" />
          <path d="M24 12v27" />
          <path className="gs-glow" d="M13 17h6M13 22h6M29 17h6M29 22h6M13 27h6M29 27h6" opacity=".7" />
        </g>
      )}
      {name === "lights" && (
        <g {...common}>
          <rect x="17" y="18" width="14" height="24" rx="3" />
          <path className="gs-beam" d="M24 14V6M15 15l-5-5M33 15l5-5M12 22H6M36 22h6" />
          <circle cx="24" cy="37" r="1.4" fill="currentColor" />
        </g>
      )}
      {name === "drum" && (
        <g {...common}>
          <ellipse cx="24" cy="20" rx="14" ry="5" />
          <path d="M10 20v12c0 2.8 6.3 5 14 5s14-2.2 14-5V20" />
          <path d="M10 26l28 0M14 24l6 12M34 24l-6 12" opacity=".5" />
          <path className="gs-stick" d="M30 4l-6 13M40 7l-12 11" />
        </g>
      )}
    </svg>
  );
}

function Chakra({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="100" cy="100" r="14" fill="none" stroke="currentColor" strokeWidth="5" />
      {Array.from({ length: 24 }, (_, k) => (
        <line key={k} x1="100" y1="100" x2="100" y2="10" stroke="currentColor" strokeWidth="2.4" transform={`rotate(${k * 15} 100 100)`} />
      ))}
    </svg>
  );
}

function Photo({ src, caption, lang, n = 2 }: { src: string; caption?: L; lang: Lang; n?: number }) {
  return (
    <figure className="gs-photo rv" style={d(n)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${IMG}/${src}`} alt={caption ? caption[lang] : ""} />
      <span className="gs-photo-shine" />
      {caption && <figcaption>{caption[lang]}</figcaption>}
    </figure>
  );
}

function FullImage({ src, kicker, title, text, lang, place }: { src: string; kicker: L; title: L; text: L; lang: Lang; place?: string }) {
  return (
    <div className="gs-full">
      <div className="gs-kb" style={{ backgroundImage: `url(${IMG}/${src})` }} />
      <div className="gs-full-shade" />
      <div className="gs-full-copy">
        {place && (
          <p className="gs-pin rv" style={d(0)}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="currentColor" />
              <circle cx="12" cy="10" r="2.6" fill="#0b1f4a" />
            </svg>
            {place}
          </p>
        )}
        <p className="gs-kicker gs-kicker-left rv" style={d(1)}>
          <span className="gs-kicker-line" />
          {kicker[lang]}
        </p>
        <h2 className="gs-title gs-title-xl rv" style={d(2)}>
          {title[lang]}
        </h2>
        <p className="gs-lead rv" style={d(3)}>
          {text[lang]}
        </p>
        <p className="gs-note gs-note-left rv" style={d(4)}>
          {NOTE[lang]}
        </p>
      </div>
    </div>
  );
}

function Rays() {
  return <div className="gs-rays" aria-hidden />;
}

/* ---------- the deck ---------- */

function slides(lang: Lang, go: (n: number) => void): ReactNode[] {
  const t = (l: L) => l[lang];
  return [
    // 1. Cover
    <div key="cover" className="gs-full gs-cover">
      <div className="gs-kb gs-kb-slow" style={{ backgroundImage: `url(${IMG}/gateway.jpg)` }} />
      <div className="gs-full-shade gs-cover-shade" />
      <Rays />
      <div className="gs-cover-copy">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="gs-cover-logo rv" style={d(0)} src={`${IMG}/logo-white.png`} alt="IndoStage" />
        <p className="gs-kicker rv" style={d(1)}>
          <span className="gs-kicker-line" />
          {lang === "mr" ? "सादर करत आहे" : "presents"}
          <span className="gs-kicker-line" />
        </p>
        <h1 className="gs-hero gs-shimmer rv-hero">{lang === "mr" ? "ज्ञानसूर्य" : "GYANSURYA"}</h1>
        <p className="gs-sub rv" style={d(5)}>
          {lang === "mr" ? "डॉ. बाबासाहेब आंबेडकर यांच्या जीवनावर भव्य नृत्यनाट्य" : "A grand dance-drama on the life of Dr. Babasaheb Ambedkar"}
        </p>
        <div className="gs-meta-row rv" style={d(6)}>
          <span>{lang === "mr" ? "९० मिनिटे" : "90 minutes"}</span>
          <i />
          <span>{lang === "mr" ? "सुमारे १२० कलाकार" : "~120 artists"}</span>
          <i />
          <span>{lang === "mr" ? "लाईव्ह संगीत" : "Live music"}</span>
        </div>
        <button className="gs-start rv" style={d(7)} onClick={() => go(1)}>
          {lang === "mr" ? "सादरीकरण सुरू करा" : "Begin the journey"}
          <Arrow />
        </button>
      </div>
    </div>,

    // 2. Concept
    <div key="concept" className="gs-split">
      <div className="gs-pane">
        <Kicker n={0}>{lang === "mr" ? "संकल्पना" : "The concept"}</Kicker>
        <Title>{lang === "mr" ? "“मी भारताचे संविधान बोलतेय.”" : "“I am the Constitution of India.”"}</Title>
        <p className="gs-lead rv" style={d(2)}>
          {lang === "mr"
            ? "संविधान स्वतः सूत्रधार बनून आपल्या शिल्पकाराची कहाणी सांगते. माझा जन्म १९४९ मध्ये झाला, पण माझ्या निर्मात्याचा प्रवास खूप आधी सुरू झाला होता."
            : "The Constitution itself narrates the story of its architect. “I was born in 1949, but the journey of my maker began long before.”"}
        </p>
        <ul className="gs-list">
          {[
            { mr: "फक्त दुःख नाही: जिद्द, ज्ञान, संघर्ष आणि विजयाचा उत्सव", en: "Not only pain, but resolve, knowledge, struggle and victory" },
            { mr: "नृत्य, नाट्य, मराठी रॅप, पोवाडा आणि लाईव्ह संगीत", en: "Dance, drama, Marathi rap, powada and live music" },
            { mr: "भव्य LED दृश्ये आणि खास सेट्स", en: "Spectacular LED visuals and special sets" },
            { mr: "संपूर्ण प्रेक्षकांचे उद्देशिकेचे सामूहिक वाचन", en: "The whole audience reads the Preamble together" },
          ].map((x, k) => (
            <li key={x.en} className="rv" style={d(3 + k)}>
              {t(x)}
            </li>
          ))}
        </ul>
      </div>
      <div className="gs-pane-media">
        <Photo src="book.jpg" caption={NOTE} lang={lang} n={2} />
      </div>
    </div>,

    // 3. At a glance
    <div key="glance" className="gs-center">
      <Chakra className="gs-chakra-bg" />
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
        ].map((s, k) => (
          <div key={s.l.en} className="gs-stat rv" style={d(2 + k)}>
            <b>
              <Count value={s.n} />
            </b>
            <span>{t(s.l)}</span>
          </div>
        ))}
      </div>
      <p className="gs-lead gs-narrow rv" style={d(9)}>
        {lang === "mr"
          ? "१४ एप्रिल, भीमजयंतीसाठी. मराठी भाषेत, देशभरातील प्रेक्षकांसाठी."
          : "Created for 14 April, Bhim Jayanti. Performed in Marathi, for audiences across India."}
      </p>
    </div>,

    // 4. Nine scenes
    <div key="scenes" className="gs-center gs-wide">
      <Kicker>{lang === "mr" ? "९० मिनिटांचा प्रवास" : "The 90-minute journey"}</Kicker>
      <Title>{lang === "mr" ? "नऊ प्रसंग" : "Nine scenes"}</Title>
      <div className="gs-timeline rv" style={d(2)}>
        <span className="gs-timeline-fill" />
        {scenes.map((s) => (
          <i key={s.n} style={{ left: `${(parseInt(s.time) / 90) * 100}%` }} />
        ))}
      </div>
      <div className="gs-grid3">
        {scenes.map((s, k) => (
          <div key={s.n} className="gs-card rv" style={d(3 + k * 0.6)}>
            <div className="gs-card-top">
              <span className="gs-num">{s.n}</span>
              <span className="gs-time">
                {s.time} {lang === "mr" ? "मि." : "min"}
              </span>
            </div>
            <h3>{t(s.title)}</h3>
            <p>{t(s.text)}</p>
          </div>
        ))}
      </div>
    </div>,

    // 5. Signature moments
    <div key="moments" className="gs-center gs-wide">
      <Kicker>{lang === "mr" ? "अविस्मरणीय क्षण" : "Unforgettable moments"}</Kicker>
      <Title>{lang === "mr" ? "प्रेक्षकांच्या मनात राहणारे सहा क्षण" : "Six moments the audience will carry home"}</Title>
      <div className="gs-grid3">
        {moments.map((m, k) => (
          <div key={m.title.en} className="gs-card gs-card-moment rv" style={d(2 + k * 0.7)}>
            <span className="gs-icon-ring">
              <Icon name={m.icon} />
            </span>
            <h3>{t(m.title)}</h3>
            <p>{t(m.text)}</p>
          </div>
        ))}
      </div>
    </div>,

    // 6. Stage design (annotated)
    <div key="stage" className="gs-center gs-stage-slide">
      <Kicker>{lang === "mr" ? "मंच रचना" : "Stage design"}</Kicker>
      <Title>{lang === "mr" ? "मंचावर काय काय असेल" : "Inside the stage"}</Title>
      <div className="gs-stage rv" style={d(2)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${IMG}/book.jpg`} alt="" />
        {hotspots.map((h, k) => (
          <div key={h.title.en} className={`gs-hot gs-hot-${h.side ?? "c"}`} style={{ left: `${h.x}%`, top: `${h.y}%`, ...d(4 + k) }}>
            <span className="gs-hot-dot" />
            <span className="gs-hot-tag">
              <b>{t(h.title)}</b>
              <em>{t(h.text)}</em>
            </span>
          </div>
        ))}
      </div>
      <p className="gs-note rv" style={d(10)}>
        {NOTE[lang]}
      </p>
    </div>,

    // 7. Scene visuals
    <div key="visuals" className="gs-center gs-wide">
      <Kicker>{lang === "mr" ? "दृश्य कल्पना" : "Scene visualisation"}</Kicker>
      <Title>{lang === "mr" ? "मंचावर असे दिसेल" : "How it will look on stage"}</Title>
      <div className="gs-grid2">
        <Photo src="water.jpg" lang={lang} n={2} caption={{ mr: "प्रसंग ४: चवदार तळे आणि पाण्याचा पडदा", en: "Scene 4 · Chavdar Tale and the water curtain" }} />
        <Photo src="lotus.jpg" lang={lang} n={3} caption={{ mr: "प्रसंग ८: धम्मदीक्षा, कमळ रचना", en: "Scene 8 · Dhamma Diksha, the lotus formation" }} />
      </div>
      <p className="gs-note rv" style={d(5)}>
        {NOTE[lang]}
      </p>
    </div>,

    // 8. Gateway
    <FullImage
      key="gateway"
      src="gateway.jpg"
      lang={lang}
      place="Mumbai"
      kicker={{ mr: "प्रस्तावित स्थळ १", en: "Proposed venue 1" }}
      title={{ mr: "गेटवे ऑफ इंडिया", en: "Gateway of India" }}
      text={{
        mr: "१९१३ मध्ये ज्या बंदरातून तरुण भीमराव ज्ञानासाठी निघाले, त्याच समुद्रासमोर. मागचा खरा समुद्रच सेटचा भाग बनतो.",
        en: "Before the very harbour from which a young Bhimrao sailed in 1913 in pursuit of knowledge. The real sea becomes part of the set.",
      }}
    />,

    // 9. Beyond the stage
    <div key="beyond" className="gs-split gs-split-rev">
      <div className="gs-pane">
        <Kicker n={0}>{lang === "mr" ? "पर्यायी · परवानगीवर अवलंबून" : "Optional · subject to permission"}</Kicker>
        <Title>{lang === "mr" ? "मंचाच्या पलीकडे" : "Beyond the stage"}</Title>
        <ul className="gs-list gs-list-rich">
          {addons.map((a, k) => (
            <li key={a.title.en} className="rv" style={d(2 + k)}>
              <b>{t(a.title)}</b>
              <span>{t(a.text)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="gs-stack">
        <Photo src="projection.jpg" lang={lang} n={2} caption={{ mr: "प्रोजेक्शन मॅपिंग", en: "Projection mapping" }} />
        <Photo src="drone.jpg" lang={lang} n={3} caption={{ mr: "ड्रोन शो", en: "Drone show" }} />
      </div>
    </div>,

    // 10. India Gate
    <FullImage
      key="indiagate"
      src="indiagate.jpg"
      lang={lang}
      place="New Delhi"
      kicker={{ mr: "प्रस्तावित स्थळ २", en: "Proposed venue 2" }}
      title={{ mr: "इंडिया गेट", en: "India Gate" }}
      text={{
        mr: "राष्ट्रीय राजधानीत, संविधानाच्या शिल्पकाराला राष्ट्राची मानवंदना, देशभर प्रक्षेपणासह.",
        en: "In the national capital, a nation's tribute to the architect of its Constitution, with a nationwide broadcast.",
      }}
    />,

    // 11. Jio World
    <FullImage
      key="jio"
      src="jio.jpg"
      lang={lang}
      place="Mumbai · BKC"
      kicker={{ mr: "प्रस्तावित स्थळ ३ · बंदिस्त सभागृह", en: "Proposed venue 3 · indoor" }}
      title={{ mr: "जिओ वर्ल्ड कन्व्हेन्शन सेंटर", en: "Jio World Convention Centre" }}
      text={{
        mr: "हवामानाची चिंता नाही, उत्तम ध्वनी आणि प्रकाश. मान्यवर आणि कुटुंबांसाठी आदर्श.",
        en: "Weather-proof, with superb acoustics and lighting. Ideal for dignitaries and families. The same production, scaled to the hall.",
      }}
    />,

    // 12. Music
    <div key="music" className="gs-center gs-wide">
      <Kicker>{lang === "mr" ? "संगीत" : "The music"}</Kicker>
      <Title>{lang === "mr" ? "नऊ गाणी, लाईव्ह बँडसह" : "Nine songs, with a live band"}</Title>
      <div className="gs-songs">
        {songs.map((s, k) => (
          <div key={s.n} className="gs-song rv" style={d(2 + k * 0.5)}>
            <span className="gs-eq" aria-hidden>
              <i style={{ animationDelay: `${-k * 0.13}s` }} />
              <i style={{ animationDelay: `${-k * 0.29}s` }} />
              <i style={{ animationDelay: `${-k * 0.41}s` }} />
              <i style={{ animationDelay: `${-k * 0.07}s` }} />
            </span>
            <b>{t(s.title)}</b>
            <em>{t(s.style)}</em>
          </div>
        ))}
      </div>
      <p className="gs-lead gs-narrow rv" style={d(8)}>
        {lang === "mr"
          ? "बहुतांश मूळ गाणी आणि भीमगीताचे नवे रूप. १२ वादकांचा फ्युजन बँड आणि ३० आवाजांचा कोरस."
          : "Mostly original compositions plus a reimagined Bhimgeet, performed by a 12-piece fusion band and a 30-voice chorus."}
      </p>
    </div>,

    // 13. Cast
    <div key="cast" className="gs-center">
      <Chakra className="gs-chakra-bg" />
      <Kicker>{lang === "mr" ? "कलाकार आणि टीम" : "Cast & team"}</Kicker>
      <Title>{lang === "mr" ? "मंचावर सुमारे १२० कलाकार" : "About 120 artists on stage"}</Title>
      <div className="gs-stats">
        {cast.map((c, k) => (
          <div key={c.label.en} className="gs-stat rv" style={d(2 + k)}>
            <b>
              <Count value={c.n} />
            </b>
            <span>{t(c.label)}</span>
          </div>
        ))}
      </div>
      <p className="gs-lead gs-narrow rv" style={d(9)}>
        {lang === "mr"
          ? "सूत्रधार: प्रज्ञा काळे. सोबत दिग्दर्शक, लेखक, गीतकार, संगीत दिग्दर्शक, नृत्यदिग्दर्शक, वेशभूषा व प्रकाशयोजनाकार आणि ४० जणांची निर्मिती टीम."
          : "Narrator: Pradnya Kale. Supported by a director, writer, lyricist, music director, choreographers, costume and lighting designers and a 40-strong production crew."}
      </p>
    </div>,

    // 14. Impact
    <div key="impact" className="gs-center gs-wide">
      <Kicker>{lang === "mr" ? "परिणाम" : "The impact"}</Kicker>
      <Title>{lang === "mr" ? "एका प्रयोगापलीकडचा वारसा" : "A legacy beyond one evening"}</Title>
      <div className="gs-impact">
        {impact.map((x, k) => (
          <div key={x.n} className="gs-impact-item rv" style={d(2 + k)}>
            <span className="gs-impact-n">{x.n}</span>
            <h3>{t(x.title)}</h3>
            <p>{t(x.text)}</p>
          </div>
        ))}
      </div>
    </div>,

    // 15. Requirements
    <div key="req" className="gs-center gs-wide">
      <Kicker>{lang === "mr" ? "सहकार्य" : "Partnership"}</Kicker>
      <Title>{lang === "mr" ? "कोण काय करेल" : "Who does what"}</Title>
      <div className="gs-grid2">
        {requirements.map((r, k) => (
          <div key={r.who.en} className={`gs-card gs-card-big rv ${k ? "rv-right" : "rv-left"}`} style={d(2 + k)}>
            <h3>{t(r.who)}</h3>
            <ul className="gs-list">
              {r.items.map((it, j) => (
                <li key={it.en} className="rv" style={d(3 + k + j * 0.5)}>
                  {t(it)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>,

    // 16. Roadmap
    <div key="road" className="gs-center gs-wide">
      <Kicker>{lang === "mr" ? "वाटचाल" : "Roadmap"}</Kicker>
      <Title>{lang === "mr" ? "मान्यतेपासून प्रयोगापर्यंत" : "From approval to opening night"}</Title>
      <div className="gs-road">
        <span className="gs-road-line" />
        {roadmap.map((r, k) => (
          <div key={r.step} className="gs-road-step rv" style={d(3 + k * 0.8)}>
            <span className="gs-road-dot" />
            <span className="gs-road-n">{r.step}</span>
            <h3>{t(r.title)}</h3>
            <p>{t(r.text)}</p>
          </div>
        ))}
      </div>
    </div>,

    // 17. Close
    <div key="close" className="gs-full gs-cover">
      <div className="gs-kb gs-kb-slow" style={{ backgroundImage: `url(${IMG}/drone.jpg)` }} />
      <div className="gs-full-shade gs-cover-shade" />
      <Rays />
      <div className="gs-cover-copy">
        <h2 className="gs-hero gs-hero-sm gs-shimmer rv-hero">
          {lang === "mr" ? "शिका. संघटित व्हा. संघर्ष करा." : "Educate. Agitate. Organise."}
        </h2>
        <p className="gs-sub rv" style={d(4)}>
          {lang === "mr" ? "चला, संविधानाच्या शिल्पकाराला एक अविस्मरणीय मानवंदना देऊया." : "Let us give the architect of the Constitution a tribute no one forgets."}
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="gs-close-logo rv" style={d(6)} src={`${IMG}/logo-white.png`} alt="IndoStage" />
        <p className="gs-contact rv" style={d(7)}>
          {site.founder} · {site.email} · {site.phone} · +91 836 972 9854
        </p>
        <p className="gs-jai rv" style={d(9)}>
          {lang === "mr" ? "जय भीम" : "Jai Bhim"}
        </p>
      </div>
    </div>,
  ];
}

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden style={back ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FsIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path
        d={on ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" : "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="gs-langsw" role="group" aria-label="Language">
      <span className="gs-langsw-pill" style={{ transform: lang === "en" ? "translateX(0)" : "translateX(100%)" }} />
      <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>
        English
      </button>
      <button className={lang === "mr" ? "on" : ""} onClick={() => setLang("mr")}>
        मराठी
      </button>
    </div>
  );
}

/* Floating gold dust behind every slide. */
function Dust() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d")!;
    let w = 0,
      h = 0,
      raf = 0;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const resize = () => {
      w = c.width = innerWidth * dpr;
      h = c.height = innerHeight * dpr;
    };
    resize();
    addEventListener("resize", resize);
    const ps = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: (Math.random() * 1.6 + 0.4) * dpr,
      s: Math.random() * 0.00035 + 0.0001,
      a: Math.random() * Math.PI * 2,
      o: Math.random() * 0.5 + 0.2,
    }));
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.y -= p.s;
        p.a += 0.01;
        if (p.y < -0.02) {
          p.y = 1.02;
          p.x = Math.random();
        }
        const x = (p.x + Math.sin(p.a) * 0.004) * w;
        const y = p.y * h;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(241,215,154,${p.o * (0.6 + 0.4 * Math.sin(p.a * 2))})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="gs-dust" aria-hidden />;
}

/* ---------- offline copy ---------- */
// "Save for offline" stores the page, its scripts, fonts and photos in this browser, and a service
// worker (public/gyansurya-sw.js) serves them when there is no internet at the venue.
const OFFLINE_CACHE = "gyansurya-offline-v1";
const OFFLINE_KEY = "gyansurya-offline";
const PHOTOS = ["gateway", "indiagate", "jio", "water", "lotus", "book", "drone", "projection"].map((n) => `${IMG}/${n}.jpg`);
const LOGOS = [`${IMG}/logo-white.png`, `${IMG}/logo-color.png`];

type OfflineState = { status: "idle" | "saving" | "ready" | "error"; pct: number; online: boolean; toast: boolean };

// A fingerprint of this build: when the site is updated, the script names change.
const buildSig = () =>
  Array.from(document.querySelectorAll<HTMLScriptElement>("script[src]"), (s) => s.src)
    .sort()
    .join("|");

function offlineUrls(): string[] {
  const urls = new Set<string>([location.pathname, ...PHOTOS, ...LOGOS]);
  document.querySelectorAll<HTMLScriptElement>("script[src]").forEach((s) => urls.add(s.src));
  document.querySelectorAll<HTMLLinkElement>("link[href]").forEach((l) => {
    if (["stylesheet", "preload", "modulepreload"].includes(l.rel)) urls.add(l.href);
  });
  for (const r of performance.getEntriesByType("resource")) if (r.name.includes("/_next/static/")) urls.add(r.name);
  // Every font face (both languages), including ones not shown yet.
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    for (const rule of Array.from(rules)) {
      if (!(rule instanceof CSSFontFaceRule)) continue;
      for (const m of rule.style.getPropertyValue("src").matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
        urls.add(new URL(m[1], sheet.href ?? location.href).href);
      }
    }
  }
  return [...urls].map((u) => new URL(u, location.href)).filter((u) => u.origin === location.origin).map((u) => u.pathname + u.search);
}

async function saveOffline(onPct: (pct: number) => void) {
  const reg = await navigator.serviceWorker.register("/gyansurya-sw.js", { scope: "/gyansurya" });
  const urls = offlineUrls();
  const cache = await caches.open(OFFLINE_CACHE);
  let done = 0;
  const queue = [...urls];
  const worker = async () => {
    for (let u = queue.shift(); u; u = queue.shift()) {
      const res = await fetch(u, { cache: "reload" });
      if (!res.ok) throw new Error(`${u}: ${res.status}`);
      await cache.put(u, res);
      onPct(Math.round((++done / urls.length) * 100));
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  // Drop files from older builds.
  const keep = new Set(urls.map((u) => new URL(u, location.href).href));
  for (const req of await cache.keys()) if (!keep.has(req.url)) await cache.delete(req);
  await navigator.storage?.persist?.().catch(() => false);
  if (!reg.active) await navigator.serviceWorker.ready;
  localStorage.setItem(OFFLINE_KEY, JSON.stringify({ sig: buildSig(), at: Date.now() }));
}

function useOffline() {
  const [st, setSt] = useState<OfflineState>({ status: "idle", pct: 0, online: true, toast: false });

  const save = useCallback(async (quiet = false) => {
    if (!("serviceWorker" in navigator) || !("caches" in window)) {
      setSt((s) => ({ ...s, status: "error" }));
      return;
    }
    if (!quiet) setSt((s) => ({ ...s, status: "saving", pct: 0 }));
    try {
      await saveOffline((pct) => !quiet && setSt((s) => ({ ...s, pct })));
      setSt((s) => ({ ...s, status: "ready", pct: 100, toast: !quiet }));
    } catch (err) {
      console.error("[gyansurya] offline save failed", err);
      if (!quiet) setSt((s) => ({ ...s, status: "error" }));
    }
  }, []);

  useEffect(() => {
    const net = () => setSt((s) => ({ ...s, online: navigator.onLine }));
    net();
    addEventListener("online", net);
    addEventListener("offline", net);
    // Already saved in this browser? If the site was updated since, refresh the copy quietly.
    (async () => {
      const saved = JSON.parse(localStorage.getItem(OFFLINE_KEY) ?? "null") as { sig: string } | null;
      const reg = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration("/gyansurya") : undefined;
      const page = "caches" in window ? await caches.match(location.pathname, { ignoreSearch: true }) : undefined;
      if (!saved || !reg || !page) return;
      setSt((s) => ({ ...s, status: "ready", pct: 100 }));
      if (navigator.onLine && saved.sig !== buildSig()) save(true);
    })();
    return () => {
      removeEventListener("online", net);
      removeEventListener("offline", net);
    };
  }, [save]);

  useEffect(() => {
    if (!st.toast) return;
    const t = setTimeout(() => setSt((s) => ({ ...s, toast: false })), 9000);
    return () => clearTimeout(t);
  }, [st.toast]);

  return { ...st, save: () => save(false) };
}

function OfflineButton({ lang, off }: { lang: Lang; off: ReturnType<typeof useOffline> }) {
  const mr = lang === "mr";
  const label =
    off.status === "saving"
      ? `${mr ? "सेव्ह होत आहे" : "Saving"} ${off.pct}%`
      : off.status === "ready"
        ? off.online
          ? mr
            ? "ऑफलाइन तयार"
            : "Offline ready"
          : mr
            ? "ऑफलाइन मोड"
            : "Offline mode"
        : off.status === "error"
          ? mr
            ? "पुन्हा प्रयत्न करा"
            : "Retry offline save"
          : mr
            ? "ऑफलाइन सेव्ह करा"
            : "Save for offline";
  const tip =
    off.status === "ready"
      ? mr
        ? "या Chrome मध्ये सेव्ह आहे. इंटरनेटशिवाय चालेल. पुन्हा सेव्ह करण्यासाठी क्लिक करा."
        : "Saved in this Chrome. Works without internet. Click to save again."
      : mr
        ? "हे सादरीकरण या Chrome मध्ये सेव्ह करा, म्हणजे इंटरनेटशिवाय चालेल."
        : "Save this presentation in this Chrome so it works without internet.";
  return (
    <>
      <button
        className={`gs-offline gs-offline-${off.status}`}
        onClick={off.save}
        disabled={off.status === "saving" || !off.online}
        title={tip}
        aria-label={label}
      >
        <span className="gs-offline-ico" aria-hidden>
          {off.status === "ready" ? (
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.2 4.2L19 7" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
            </svg>
          )}
        </span>
        <span className="gs-offline-txt">{label}</span>
        {off.status === "saving" && <span className="gs-offline-bar" style={{ width: `${off.pct}%` }} />}
      </button>
      {off.toast && (
        <div className="gs-toast" role="status">
          <strong>{mr ? "ऑफलाइन सेव्ह झाले ✓" : "Saved for offline ✓"}</strong>
          {mr
            ? "हे पेज बुकमार्क करा. कार्यक्रमाच्या ठिकाणी याच Chrome मध्ये www.indostage.in/gyansurya उघडा — इंटरनेटशिवाय चालेल."
            : "Bookmark this page. At the venue, open www.indostage.in/gyansurya in this same Chrome — it works without internet."}
        </div>
      )}
    </>
  );
}

// Number of slides (language does not change the count).
const TOTAL = slides("en", () => {}).length;

type Nav = { i: number; dir: 1 | -1; leaving: number | null; turn: number };

export function Presentation() {
  const [nav, setNav] = useState<Nav>({ i: 0, dir: 1, leaving: null, turn: 0 });
  const { i, dir, leaving, turn } = nav;
  const [lang, setLang] = useState<Lang>("en");
  const [fs, setFs] = useState(false);
  const [started, setStarted] = useState(false);
  const offline = useOffline();
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);

  const step = useCallback((f: (cur: number) => number) => {
    setNav((s) => {
      const to = Math.max(0, Math.min(TOTAL - 1, f(s.i)));
      if (to === s.i) return s;
      return { i: to, dir: to > s.i ? 1 : -1, leaving: s.i, turn: s.turn + 1 };
    });
  }, []);
  // Drop the outgoing slide once its exit animation has finished.
  useEffect(() => {
    if (leaving === null) return;
    const t = setTimeout(() => setNav((s) => ({ ...s, leaving: null })), 900);
    return () => clearTimeout(t);
  }, [leaving, turn]);
  const go = useCallback((n: number) => step(() => n), [step]);

  const deck = slides(lang, go);
  const total = TOTAL;
  const next = useCallback(() => step((c) => c + 1), [step]);
  const prev = useCallback(() => step((c) => c - 1), [step]);

  const toggleFs = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else root.current?.requestFullscreen?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        if (!started) setStarted(true);
        else next();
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
  }, [next, prev, go, total, toggleFs, started]);

  useEffect(() => {
    const onFs = () => setFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("fullscreenchange", onFs);
      document.body.style.overflow = "";
    };
  }, []);

  const open = (full: boolean) => {
    setStarted(true);
    root.current?.focus();
    if (full) toggleFs();
  };

  return (
    <div
      ref={root}
      tabIndex={-1}
      className={`gs-root ${lang === "mr" ? "is-mr" : "is-en"}`}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touch.current = null;
      }}
    >
      <div className="gs-bg" aria-hidden>
        <Rays />
      </div>
      <Dust />

      {/* Top bar: language left, logo + full screen right */}
      <div className="gs-top">
        <div className="gs-top-left">
          <LangSwitch lang={lang} setLang={setLang} />
          <OfflineButton lang={lang} off={offline} />
        </div>
        <div className="gs-top-right">
          {started && i !== 0 && i !== total - 1 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="gs-top-logo" src={`${IMG}/logo-white.png`} alt="IndoStage" />
          )}
          <button className="gs-iconbtn" onClick={toggleFs} aria-label={fs ? "Exit full screen" : "Full screen"} title="Full screen (F)">
            <FsIcon on={fs} />
          </button>
        </div>
      </div>

      {!started && (
        <div className="gs-gate">
          <Rays />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="gs-gate-logo rv" style={d(0)} src={`${IMG}/logo-white.png`} alt="IndoStage" />
          <h1 className="gs-hero gs-shimmer rv-hero">{lang === "mr" ? "ज्ञानसूर्य" : "GYANSURYA"}</h1>
          <p className="gs-sub rv" style={d(4)}>
            {lang === "mr" ? "डॉ. बाबासाहेब आंबेडकर यांच्या जीवनावर भव्य नृत्यनाट्य" : "A grand dance-drama on the life of Dr. Babasaheb Ambedkar"}
          </p>
          <div className="gs-gate-row rv" style={d(6)}>
            <button className="gs-start" onClick={() => open(true)}>
              <FsIcon on={false} />
              {lang === "mr" ? "पूर्ण स्क्रीनमध्ये सादर करा" : "Present in full screen"}
            </button>
            <button className="gs-start gs-ghost" onClick={() => open(false)}>
              {lang === "mr" ? "विंडोमध्ये उघडा" : "Open in window"}
            </button>
          </div>
        </div>
      )}

      {started && (
        <>
          {leaving !== null && (
            <div key={`out-${turn}`} className={`gs-slide gs-out gs-out-${dir > 0 ? "next" : "prev"}`} aria-hidden>
              {deck[leaving]}
            </div>
          )}
          <div key={`in-${i}-${lang}-${turn}`} className={`gs-slide gs-in gs-in-${dir > 0 ? "next" : "prev"}`}>
            {deck[i]}
          </div>
          <div key={`wipe-${turn}`} className="gs-wipe" aria-hidden />

          <div className="gs-chrome">
            <div className="gs-bar" style={{ width: `${((i + 1) / total) * 100}%` }} />
            <div className="gs-dots">
              {deck.map((_, n) => (
                <button key={n} className={n === i ? "on" : ""} onClick={() => go(n)} aria-label={`Slide ${n + 1}`} />
              ))}
            </div>
            <div className="gs-ctl">
              <button onClick={prev} disabled={i === 0} aria-label="Previous">
                <Arrow back />
              </button>
              <span>
                {String(i + 1).padStart(2, "0")} <em>/ {total}</em>
              </span>
              <button onClick={next} disabled={i === total - 1} aria-label="Next">
                <Arrow />
              </button>
            </div>
          </div>
          <button className="gs-hit gs-hit-l" onClick={prev} aria-label="Previous slide" tabIndex={-1} />
          <button className="gs-hit gs-hit-r" onClick={next} aria-label="Next slide" tabIndex={-1} />
        </>
      )}
    </div>
  );
}
