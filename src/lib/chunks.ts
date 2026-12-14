// Turns the structured profile (+ optional markdown notes) into small, self-contained
// chunks for retrieval. Every chunk exists in TR and EN so Turkish and English
// questions both match well; each chunk carries a header with its context
// ("Work experience — role @ company, dates") so it still makes sense on its own.

import { profile, type L, type Lang } from "../content/profile.ts";

export type Chunk = {
  id: string; // unique: `${baseId}:${lang}`
  baseId: string; // same for the TR and EN version of one chunk
  sourceId: string; // the CV item it belongs to (used for citations)
  anchor: string; // section on the site the citation links to
  lang: Lang;
  title: L;
  text: string;
};

const T = {
  overview: { tr: "Profil özeti ve iletişim", en: "Profile summary and contact" },
  exp: { tr: "İş deneyimi", en: "Work experience" },
  proj: { tr: "Proje", en: "Project" },
  skills: { tr: "Teknik beceriler", en: "Technical skills" },
  edu: { tr: "Eğitim", en: "Education" },
  certs: { tr: "Sertifikalar", en: "Certifications" },
  langs: { tr: "Yabancı diller", en: "Languages" },
  vol: { tr: "Gönüllü deneyim", en: "Volunteer experience" },
  tech: { tr: "Teknolojiler", en: "Technologies" },
  at: { tr: "—", en: "at" },
};

const LANGS: Lang[] = ["tr", "en"];

function both(baseId: string, sourceId: string, anchor: string, title: L, text: (l: Lang) => string): Chunk[] {
  return LANGS.map((lang) => ({ id: `${baseId}:${lang}`, baseId, sourceId, anchor, lang, title, text: text(lang) }));
}

export function buildChunks(notes: Chunk[] = []): Chunk[] {
  const p = profile;
  const out: Chunk[] = [];

  out.push(
    ...both("overview", "overview", "#about", T.overview, (l) =>
      [
        `${T.overview[l]}: ${p.name} — ${p.title[l]}, ${p.location[l]}.`,
        p.summary[l],
        `E-mail: ${p.email} • LinkedIn: ${p.linkedin} • GitHub: ${p.github}`,
      ].join("\n"),
    ),
  );

  for (const e of p.experience) {
    const header = (l: Lang) =>
      `${T.exp[l]}: ${e.role[l]} ${T.at[l]} ${e.company[l]} (${e.location}), ${e.period}. ${T.tech[l]}: ${e.tags.join(", ")}.`;
    const title: L = { tr: `${e.role.tr} — ${e.company.tr}`, en: `${e.role.en} — ${e.company.en}` };
    // Long entries are split into groups of 3 bullets, each repeating the header.
    for (let i = 0; i < e.bullets.length; i += 3) {
      const group = e.bullets.slice(i, i + 3);
      out.push(
        ...both(`${e.id}-${i / 3}`, e.id, `#${e.id}`, title, (l) =>
          [header(l), ...group.map((b) => `- ${b[l]}`)].join("\n"),
        ),
      );
    }
  }

  for (const pr of p.projects) {
    out.push(
      ...both(pr.id, pr.id, `#${pr.id}`, pr.name, (l) =>
        `${T.proj[l]}: ${pr.name[l]}\n${pr.summary[l]}\n${T.tech[l]}: ${pr.tags.join(", ")}.`,
      ),
    );
  }

  for (const g of p.skills) {
    out.push(
      ...both(g.id, g.id, "#skills", { tr: `${T.skills.tr}: ${g.name.tr}`, en: `${T.skills.en}: ${g.name.en}` }, (l) =>
        `${T.skills[l]} — ${g.name[l]}: ${g.items.join(", ")}.`,
      ),
    );
  }

  for (const ed of p.education) {
    out.push(
      ...both(ed.id, ed.id, "#education", ed.school, (l) =>
        `${T.edu[l]}: ${ed.degree[l]} — ${ed.school[l]}, ${ed.period}. ${ed.note[l]}`.trim(),
      ),
    );
  }

  out.push(...both("certs", "certs", "#education", T.certs, (l) => `${T.certs[l]}: ${p.certifications.map((c) => `${c.name} (${c.issuer})`).join("; ")}.`));
  out.push(...both("langs", "langs", "#education", T.langs, (l) => `${T.langs[l]}: ${p.languages.map((x) => x[l]).join("; ")}.`));
  out.push(...both("volunteer", "volunteer", "#education", T.vol, (l) => `${T.vol[l]}:\n${p.volunteer.map((v) => `- ${v[l]}`).join("\n")}`));

  return [...out, ...notes];
}

// Optional extra knowledge: content/knowledge/<name>.<tr|en>.md, split on "## " headings.
// The first "# " line is the title; an optional "anchor: #id" line sets the citation link.
export function chunksFromMarkdown(fileBase: string, lang: Lang, md: string): Chunk[] {
  const title = md.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? fileBase;
  const anchor = md.match(/^anchor:\s*(#\S+)\s*$/m)?.[1] ?? "#projects";
  const body = md.replace(/^#\s+.+$/m, "").replace(/^anchor:.*$/m, "");
  const parts = body.split(/^##\s+/m).map((s) => s.trim()).filter(Boolean);
  return parts.map((part, i) => {
    const [heading, ...rest] = part.split("\n");
    const baseId = `note-${fileBase}-${i}`;
    return {
      id: `${baseId}:${lang}`,
      baseId,
      sourceId: `note-${fileBase}`,
      anchor,
      lang,
      title: { tr: title, en: title },
      text: `${title} — ${heading.trim()}\n${rest.join("\n").trim()}`,
    };
  });
}
