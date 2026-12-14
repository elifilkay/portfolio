"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile, type Lang } from "@/content/profile";
import { ui } from "@/content/ui";
import ChatAssistant from "./ChatAssistant";
import NeuralBackground from "./NeuralBackground";
import Effects from "./Effects";

// Cycles through roles with a typing / deleting effect.
function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;
    let del = false;
    let cur = "";
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[i % words.length];
      cur = del ? word.slice(0, cur.length - 1) : word.slice(0, cur.length + 1);
      setText(cur);
      let delay = del ? 35 : 75;
      if (!del && cur === word) {
        del = true;
        delay = 1600;
      } else if (del && cur === "") {
        del = false;
        i++;
        delay = 300;
      }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <span className="typer">
      {text}
      <span className="caret" aria-hidden="true" />
    </span>
  );
}

// Counts up from 0 when scrolled into view.
function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / 1400);
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

function SectionTitle({ n, children }: { n: string; children: ReactNode }) {
  return (
    <h2 className="section-title reveal">
      <span className="num">{n}</span>
      <span className="txt">{children}</span>
      <span className="rule" />
    </h2>
  );
}

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("tr");
  const [aiOnly, setAiOnly] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    const initial: Lang = saved === "tr" || saved === "en" ? saved : navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser-only prefs after hydration
    setLang(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
  }, [lang]);

  // Highlight the nav item of the section in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const t = ui[lang];
  const p = profile;
  const projects = aiOnly ? p.projects.filter((x) => x.ai) : p.projects;
  const allSkills = p.skills.flatMap((g) => g.items);
  const half = Math.ceil(allSkills.length / 2);
  const stats = [
    { n: p.projects.length, label: t.hero.stats.projects },
    { n: p.projects.filter((x) => x.ai).length, label: t.hero.stats.ai },
    { n: 12, label: t.hero.stats.transform },
    { n: allSkills.length, label: t.hero.stats.skills },
  ];

  return (
    <>
      <Effects deps={`${lang}-${aiOnly}`} />

      <header className="topbar">
        <a href="#top" className="brand">
          <span className="brand-dot" />
          elif<span className="grad">.ai</span>
        </a>
        <nav>
          {(Object.keys(t.nav) as (keyof typeof t.nav)[]).map((k) => (
            <a key={k} href={`#${k}`} className={active === k ? "on" : ""}>
              {t.nav[k]}
            </a>
          ))}
        </nav>
        <div className="lang-switch" role="group" aria-label="Language">
          <span className="pill" style={{ transform: `translateX(${lang === "tr" ? 0 : 100}%)` }} />
          {(["tr", "en"] as Lang[]).map((l) => (
            <button key={l} className={l === lang ? "on" : ""} onClick={() => setLang(l)} aria-pressed={l === lang}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <NeuralBackground />
          <div className="hero-inner">
            <a className="status" href="#assistant">
              <span className="pulse" /> {t.hero.open} <span className="arrow">→</span>
            </a>
            <p className="eyebrow">{t.hero.hi}</p>
            <h1 className="name">
              {p.name.split(" ").map((w, i) => (
                <span key={i} className="word" style={{ animationDelay: `${0.1 + i * 0.12}s` }}>
                  {w}
                </span>
              ))}
            </h1>
            <p className="role">
              <span className="prompt">&gt;</span> <Typewriter words={t.hero.roles} />
            </p>
            <p className="loc">📍 {p.location[lang]}</p>
            <div className="hero-actions">
              <a className="btn primary" href="#assistant">
                <span className="spark">✦</span> {t.hero.askCta}
              </a>
              <a className="btn" href="#contact">{t.hero.cv}</a>
              <a className="btn icon" href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
              <a className="btn icon" href={p.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
            </div>
            <div className="stats">
              {stats.map((s) => (
                <div key={s.label} className="stat">
                  <b className="grad">
                    <CountUp to={s.n} />
                  </b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <a href="#about" className="scroll-hint" aria-label={t.hero.scroll}>
            <span className="mouse"><span /></span>
            {t.hero.scroll}
          </a>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[...allSkills.slice(0, half), ...allSkills.slice(0, half)].map((s, i) => <span key={i}>{s}</span>)}
          </div>
          <div className="track reverse">
            {[...allSkills.slice(half), ...allSkills.slice(half)].map((s, i) => <span key={i}>{s}</span>)}
          </div>
        </div>

        <section id="about">
          <SectionTitle n="01">{t.about}</SectionTitle>
          <div className="about-grid">
            <p className="lead reveal">{p.summary[lang]}</p>
            <dl className="facts card reveal">
              <div><dt>{t.facts.location}</dt><dd>{p.location[lang]}</dd></div>
              <div><dt>{t.facts.education}</dt><dd>{p.education[0].school[lang]}</dd></div>
              <div><dt>{t.facts.languages}</dt><dd>{p.languages.map((l) => l[lang]).join(" · ")}</dd></div>
              <div><dt>{t.facts.email}</dt><dd><a href={`mailto:${p.email}`}>{p.email}</a></dd></div>
            </dl>
          </div>
        </section>

        <section id="assistant" className="assistant">
          <SectionTitle n="02">{t.assistant.title}</SectionTitle>
          <p className="muted reveal">{t.assistant.lead}</p>
          <div className="terminal reveal">
            <div className="term-bar">
              <span className="dot r" />
              <span className="dot y" />
              <span className="dot g" />
              <span className="term-title">{t.terminal}</span>
              <span className="live"><span className="pulse" /> live</span>
            </div>
            <ChatAssistant lang={lang} />
          </div>
        </section>

        <section id="experience">
          <SectionTitle n="03">{t.experience}</SectionTitle>
          <ol className="timeline">
            {p.experience.map((e, i) => (
              <li key={e.id} id={e.id} className="card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="node" aria-hidden="true" />
                <div className="card-head">
                  <div>
                    <h3>{e.role[lang]}</h3>
                    <p className="org">{e.company[lang]} · {e.location}</p>
                  </div>
                  <span className="period">{e.period}</span>
                </div>
                <ul>
                  {e.bullets.map((b, j) => <li key={j}>{b[lang]}</li>)}
                </ul>
                <div className="tags">{e.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects">
          <div className="section-head">
            <SectionTitle n="04">{t.projects}</SectionTitle>
            <div className="filter">
              <span className="pill" style={{ transform: `translateX(${aiOnly ? 100 : 0}%)` }} />
              <button className={!aiOnly ? "on" : ""} onClick={() => setAiOnly(false)}>{t.filterAll}</button>
              <button className={aiOnly ? "on" : ""} onClick={() => setAiOnly(true)}>{t.filterAi}</button>
            </div>
          </div>
          <div className="bento">
            {projects.map((pr, i) => (
              <article
                key={pr.id}
                id={pr.id}
                className={`card tilt project reveal${pr.ai ? " ai" : ""}${i === 0 ? " wide" : ""}`}
                style={{ transitionDelay: `${(i % 3) * 70}ms` }}
              >
                <div className="proj-top">
                  <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                  {pr.ai && <span className="badge">✦ {t.aiBadge}</span>}
                </div>
                <h3>{pr.name[lang]}</h3>
                <p>{pr.summary[lang]}</p>
                <div className="tags">{pr.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <SectionTitle n="05">{t.skills}</SectionTitle>
          <div className="grid skills">
            {p.skills.map((g, i) => (
              <div key={g.id} className="card tilt reveal" style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
                <h3>{g.name[lang]}</h3>
                <div className="tags">{g.items.map((s) => <span key={s}>{s}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="education">
          <SectionTitle n="06">{t.education}</SectionTitle>
          <div className="grid">
            {p.education.map((ed) => (
              <div key={ed.id} className="card reveal">
                <span className="period">{ed.period}</span>
                <h3>{ed.school[lang]}</h3>
                <p>{ed.degree[lang]}</p>
                {ed.note[lang] && <p className="muted">{ed.note[lang]}</p>}
              </div>
            ))}
            <div className="card reveal">
              <h3>{t.langs}</h3>
              <ul>{p.languages.map((l) => <li key={l.en}>{l[lang]}</li>)}</ul>
              <h3 className="mt">{t.volunteer}</h3>
              <ul>{p.volunteer.map((v) => <li key={v.en}>{v[lang]}</li>)}</ul>
            </div>
            <div className="card certs reveal">
              <h3>
                {t.certs} <span className="count">{p.certifications.length}</span>
              </h3>
              <div className="cert-grid">
                {p.certifications.map((c, i) => (
                  <div key={c.name} className="cert" style={{ animationDelay: `${i * 40}ms` }}>
                    <span className="cert-name">{c.name}</span>
                    <span className="cert-meta">{c.issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <SectionTitle n="07">{t.contact.title}</SectionTitle>
          <p className="big reveal">
            <span className="grad anim">{t.contactBig}</span>
          </p>
          <p className="lead reveal">{t.contact.lead}</p>
          <div className="hero-actions center reveal">
            <a className="btn primary" href={`mailto:${p.email}`}>✉ {p.email}</a>
            <a className="btn" href={p.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
            <a className="btn" href={p.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
          </div>
        </section>
      </main>

      <footer>
        <span>© {p.name}</span>
        <span className="muted">{t.footer}</span>
      </footer>
    </>
  );
}
