import { ImageResponse } from "next/og";

// Link preview card (LinkedIn, WhatsApp, Slack, X…) for the portfolio.
export const alt = "Elif İlkay Özkan — Data & AI Engineer | Software Engineer. LLM tabanlı RAG portfolyo asistanı.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const nodes = [
  [930, 90], [1050, 170], [980, 260], [1120, 300], [860, 210], [1010, 400], [900, 340], [1110, 460], [960, 520], [820, 450],
];
const links = [[0, 1], [0, 4], [1, 2], [2, 4], [2, 3], [2, 6], [3, 5], [5, 6], [5, 7], [6, 9], [7, 8], [8, 9], [5, 8]];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "70px 80px", background: "#05050b", color: "#ecebf5", position: "relative",
          backgroundImage:
            "radial-gradient(circle at 15% 10%, rgba(124,58,237,0.45), transparent 45%), radial-gradient(circle at 90% 85%, rgba(8,145,178,0.40), transparent 45%), radial-gradient(circle at 60% 110%, rgba(219,39,119,0.25), transparent 40%)",
        }}
      >
        <svg width="1200" height="630" style={{ position: "absolute", top: 0, left: 0 }}>
          {links.map(([a, b], i) => (
            <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="rgba(167,139,250,0.45)" strokeWidth="2" />
          ))}
          {nodes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 7 : 5} fill={i % 2 ? "#22d3ee" : "#a78bfa"} />
          ))}
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 26, color: "#a5f3fc" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#34d399" }} />
          AI Engineer / Software Engineer
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 22, fontSize: 92, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>
          <span>Elif İlkay</span>
          <span style={{ backgroundImage: "linear-gradient(90deg, #a78bfa, #22d3ee, #f472b6)", backgroundClip: "text", color: "transparent" }}>Özkan</span>
        </div>
        <div style={{ marginTop: 26, fontSize: 34, color: "#c9c8dc" }}>Data & AI Engineer · Software Engineer</div>
        <div
          style={{
            display: "flex", alignItems: "center", gap: 14, marginTop: 40, padding: "16px 26px", alignSelf: "flex-start",
            fontSize: 28, borderRadius: 999, border: "2px solid rgba(167,139,250,0.55)", background: "rgba(255,255,255,0.05)",
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: 6, background: "#22d3ee" }} /> {"LLM tabanlı RAG asistanı · CV'me soru sorun"}
        </div>
      </div>
    ),
    size,
  );
}
