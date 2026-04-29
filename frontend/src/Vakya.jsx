import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#050510",
  bg2: "#0d0d1f",
  bg3: "#12122a",
  card: "#0f0f22",
  border: "rgba(255,255,255,0.07)",
  accent: "#6c63ff",
  accent2: "#a78bfa",
  teal: "#2dd4bf",
  coral: "#f87171",
  amber: "#fbbf24",
  text: "#f0f0ff",
  muted: "#8888aa",
  dim: "#444466",
};

const participants = [
  { name: "Aryan M.", initials: "AM", score: 87, color: "#6c63ff", bar: "#6c63ff" },
  { name: "Priya S.", initials: "PS", score: 72, color: "#2dd4bf", bar: "#2dd4bf" },
  { name: "Rohan K.", initials: "RK", score: 65, color: "#a78bfa", bar: "#a78bfa" },
  { name: "Sneha L.", initials: "SL", score: 58, color: "#fbbf24", bar: "#fbbf24" },
  { name: "Dev P.", initials: "DP", score: 41, color: "#f87171", bar: "#f87171" },
];

const features = [
  {
    num: "01",
    icon: "🎙",
    title: "Speech Analysis",
    desc: "Tone, pace, clarity, and fluency assessed in real time. Every pause, emphasis, and vocal quality metric captured with sub-second precision.",
    color: "#6c63ff",
  },
  {
    num: "02",
    icon: "📝",
    title: "NLP Content Scoring",
    desc: "Semantic relevance, argument depth, and originality scored by large language models. Repetition detected and flagged automatically.",
    color: "#2dd4bf",
  },
  {
    num: "03",
    icon: "👁",
    title: "Body Language AI",
    desc: "Gesture recognition, posture analysis, eye contact detection — engagement decoded from visual signals without any wearables.",
    color: "#a78bfa",
  },
  {
    num: "04",
    icon: "📊",
    title: "Personalized Reports",
    desc: "Individual scorecards with dimension-level breakdowns, trend graphs, and actionable improvement suggestions delivered instantly.",
    color: "#fbbf24",
  },
];

const problems = [
  {
    icon: "⚖️",
    title: "Subjective & Biased",
    desc: "Evaluator mood and preferences heavily skew scores — the same performance gets a 7 from one judge and a 4 from another.",
    color: "#f87171",
  },
  {
    icon: "🎲",
    title: "Inconsistent Standards",
    desc: "No two evaluators apply the same rubric. Cross-session comparison becomes meaningless without a fixed measurement baseline.",
    color: "#fbbf24",
  },
  {
    icon: "🕳",
    title: "Critical Blind Spots",
    desc: "Silent participants go unnoticed, repeated arguments pass undetected, and emotional engagement is completely invisible to human raters.",
    color: "#a78bfa",
  },
];

const pipeline = [
  { step: "Capture", desc: "Audio + video stream ingested live", icon: "📡" },
  { step: "Transcribe", desc: "Speech-to-text with speaker diarization", icon: "🔤" },
  { step: "Analyze", desc: "Parallel multimodal model inference", icon: "🧠" },
  { step: "Score", desc: "Bias-free algorithmic evaluation", icon: "📐" },
  { step: "Deliver", desc: "Instant individual report generation", icon: "⚡" },
];

const stats = [
  { value: "100%", label: "Bias eliminated", sub: "Algorithmic scoring only" },
  { value: "0.3s", label: "Latency", sub: "Real-time processing" },
  { value: "8×", label: "Faster evaluation", sub: "vs manual review" },
  { value: "∞", label: "Consistent scale", sub: "From 5 to 50,000 sessions" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimatedBar({ score, color, delay = 0 }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(score), 300 + delay);
    return () => clearTimeout(t);
  }, [score, delay]);
  return (
    <div style={{ flex: 1, height: 6, background: "rgba(255,255,255,0.07)", borderRadius: 3, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${width}%`, background: color, borderRadius: 3, transition: "width 1s cubic-bezier(.16,1,.3,1)" }} />
    </div>
  );
}

function ScoreCard() {
  return (
    <div style={{
      background: COLORS.card,
      border: `1px solid ${COLORS.border}`,
      borderRadius: 20,
      padding: "1.6rem",
      boxShadow: "0 0 60px rgba(108,99,255,0.12)",
      position: "relative",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.2rem" }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: COLORS.muted }}>
          Live session · GD Round 4A
        </span>
        <span style={{
          background: "rgba(247,71,71,0.15)", color: "#f87171", fontSize: 10, fontWeight: 700,
          padding: "3px 10px", borderRadius: 50, letterSpacing: "0.08em",
          animation: "pulse 1.5s ease-in-out infinite",
        }}>● LIVE</span>
      </div>
      {participants.map((p, i) => (
        <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: i < participants.length - 1 ? 14 : 0 }}>
          <div style={{
            width: 34, height: 34, borderRadius: "50%", background: p.color + "22",
            border: `1px solid ${p.color}44`, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 11, fontWeight: 700, color: p.color, flexShrink: 0,
          }}>{p.initials}</div>
          <span style={{ fontSize: 13, fontWeight: 500, color: COLORS.text, minWidth: 72 }}>{p.name}</span>
          <AnimatedBar score={p.score} color={p.bar} delay={i * 120} />
          <span style={{ fontSize: 13, fontWeight: 700, color: p.color, minWidth: 30, textAlign: "right" }}>{p.score}</span>
        </div>
      ))}
      <div style={{
        position: "absolute", top: -12, right: -12,
        background: COLORS.bg2, border: `1px solid ${COLORS.border}`,
        borderRadius: 10, padding: "6px 12px", fontSize: 11, fontWeight: 600,
        color: COLORS.teal, display: "flex", alignItems: "center", gap: 6,
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      }}>🎙 Speech: 94% analyzed</div>
      <div style={{
        position: "absolute", bottom: -12, left: -12,
        background: COLORS.bg2, border: `1px solid ${COLORS.border}`,
        borderRadius: 10, padding: "6px 12px", fontSize: 11, fontWeight: 600,
        color: COLORS.accent2, display: "flex", alignItems: "center", gap: 6,
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      }}>⚡ 0.3s latency</div>
    </div>
  );
}

function Navbar({ onDemo }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const scroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(5,5,16,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? `1px solid ${COLORS.border}` : "none",
      transition: "all 0.3s",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 5%", height: 64,
    }}>
      <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.4rem", color: COLORS.accent, letterSpacing: "-0.02em" }}>VAKYA</span>
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {["problem", "features", "pipeline", "impact"].map(id => (
          <button key={id} onClick={() => scroll(id)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: "0.85rem", color: COLORS.muted, fontFamily: "'DM Sans', sans-serif",
            textTransform: "capitalize", transition: "color .2s",
          }}
            onMouseEnter={e => e.target.style.color = COLORS.text}
            onMouseLeave={e => e.target.style.color = COLORS.muted}
          >{id}</button>
        ))}
        <button onClick={onDemo} style={{
          background: COLORS.accent, color: "#fff", border: "none",
          padding: "0.45rem 1.3rem", borderRadius: 50, fontSize: "0.85rem",
          fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
          boxShadow: "0 0 20px rgba(108,99,255,0.4)", transition: "opacity .2s",
        }}>Request demo</button>
      </div>
    </nav>
  );
}

function Hero({ onDemo }) {
  const scroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "0 5%", paddingTop: 64, background: COLORS.bg,
      position: "relative", overflow: "hidden",
    }}>
      {/* Background glow blobs */}
      <div style={{ position: "absolute", top: "10%", left: "20%", width: 500, height: 500, background: "radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "15%", width: 400, height: 400, background: "radial-gradient(circle, rgba(45,212,191,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center", maxWidth: 1100, margin: "0 auto", width: "100%" }}>
        <div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(108,99,255,0.12)", border: "1px solid rgba(108,99,255,0.3)",
            borderRadius: 50, padding: "5px 16px 5px 8px", marginBottom: "1.8rem",
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: "50%", background: COLORS.accent,
              display: "inline-block", animation: "pulse 2s ease-in-out infinite",
            }} />
            <span style={{ fontSize: 12, color: COLORS.accent2, fontWeight: 500 }}>AI-Powered · Multimodal · Real-time</span>
          </div>

          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: "3.8rem", lineHeight: 1.06, letterSpacing: "-0.04em",
            color: COLORS.text, marginBottom: "1.4rem",
          }}>
            Group Discussion<br />
            <span style={{ color: COLORS.accent }}>Evaluation</span><br />
            <span style={{ color: COLORS.muted }}>Reimagined.</span>
          </h1>

          <p style={{ fontSize: "1.05rem", lineHeight: 1.75, color: COLORS.muted, maxWidth: 440, marginBottom: "2.5rem", fontWeight: 300 }}>
            VAKYA fuses speech AI, NLP, and body language detection to score every participant fairly — in real time, at any scale.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button onClick={onDemo} style={{
              background: COLORS.accent, color: "#fff", border: "none",
              padding: "0.85rem 2rem", borderRadius: 50, fontSize: "0.95rem",
              fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 4px 30px rgba(108,99,255,0.4)", transition: "transform .15s, box-shadow .15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 40px rgba(108,99,255,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 30px rgba(108,99,255,0.4)"; }}
            >Get started free →</button>
            <button onClick={() => scroll("pipeline")} style={{
              background: "transparent", color: COLORS.text,
              border: `1px solid ${COLORS.border}`, padding: "0.85rem 2rem",
              borderRadius: 50, fontSize: "0.95rem", fontWeight: 500,
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "background .15s",
            }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >See how it works</button>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <ScoreCard />
        </div>
      </div>
    </section>
  );
}

function Section({ id, children, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <section id={id} ref={ref} style={{
      padding: "7rem 5%", background: COLORS.bg,
      opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(40px)",
      transition: "opacity 0.7s ease, transform 0.7s ease",
      ...style,
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>{children}</div>
    </section>
  );
}

function SectionLabel({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.accent, marginBottom: 12 }}>{children}</div>;
}

function SectionTitle({ children }) {
  return <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "2.4rem", letterSpacing: "-0.03em", color: COLORS.text, lineHeight: 1.15, marginBottom: "1rem" }}>{children}</h2>;
}

function ProblemSection() {
  return (
    <Section id="problem" style={{ background: COLORS.bg2 }}>
      <SectionLabel>The challenge</SectionLabel>
      <SectionTitle>Traditional GD evaluation<br />is fundamentally broken</SectionTitle>
      <p style={{ color: COLORS.muted, fontSize: "1rem", maxWidth: 500, lineHeight: 1.7, marginBottom: "3rem" }}>
        Every stage of manual evaluation introduces noise. VAKYA replaces guesswork with data.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
        {problems.map((p) => (
          <div key={p.title} style={{
            background: COLORS.card, border: `1px solid ${COLORS.border}`,
            borderRadius: 20, padding: "2rem", transition: "transform .2s, box-shadow .2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.4)`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
          >
            <div style={{
              width: 48, height: 48, borderRadius: 14, background: p.color + "18",
              border: `1px solid ${p.color}30`, display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: "1.4rem", marginBottom: "1.2rem",
            }}>{p.icon}</div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.05rem", color: COLORS.text, marginBottom: 8 }}>{p.title}</h3>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.65, color: COLORS.muted }}>{p.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function FeaturesSection() {
  return (
    <Section id="features">
      <SectionLabel>Core capabilities</SectionLabel>
      <SectionTitle>Everything VAKYA<br />sees, hears, and measures</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem", marginTop: "3rem" }}>
        {features.map((f) => (
          <div key={f.num} style={{
            background: COLORS.card, border: `1px solid ${COLORS.border}`,
            borderRadius: 20, padding: "2rem", display: "flex", gap: "1.5rem",
            transition: "border-color .2s, box-shadow .2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = f.color + "60"; e.currentTarget.style.boxShadow = `0 0 40px ${f.color}18`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.boxShadow = ""; }}
          >
            <div>
              <div style={{
                width: 52, height: 52, borderRadius: 14, background: f.color + "18",
                border: `1px solid ${f.color}30`, display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "1.5rem",
              }}>{f.icon}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: f.color, marginBottom: 8 }}>{f.num}</div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem", color: COLORS.text, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ fontSize: "0.87rem", lineHeight: 1.65, color: COLORS.muted }}>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function PipelineSection() {
  return (
    <Section id="pipeline" style={{ background: COLORS.bg2 }}>
      <SectionLabel>The pipeline</SectionLabel>
      <SectionTitle>Raw discussion → structured insight<br />in under a second</SectionTitle>
      <div style={{ display: "flex", alignItems: "stretch", gap: 0, marginTop: "3rem", borderRadius: 20, overflow: "hidden", border: `1px solid ${COLORS.border}` }}>
        {pipeline.map((p, i) => (
          <div key={p.step} style={{ flex: 1, background: COLORS.card, padding: "2rem 1.5rem", borderRight: i < pipeline.length - 1 ? `1px solid ${COLORS.border}` : "none", position: "relative", transition: "background .2s" }}
            onMouseEnter={e => e.currentTarget.style.background = COLORS.bg3}
            onMouseLeave={e => e.currentTarget.style.background = COLORS.card}
          >
            <div style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>{p.icon}</div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: COLORS.accent, marginBottom: 6 }}>{String(i + 1).padStart(2, "0")}</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.95rem", color: COLORS.text, marginBottom: 8 }}>{p.step}</div>
            <div style={{ fontSize: "0.8rem", color: COLORS.muted, lineHeight: 1.55 }}>{p.desc}</div>
            {i < pipeline.length - 1 && (
              <div style={{ position: "absolute", right: -10, top: "50%", transform: "translateY(-50%)", zIndex: 2, color: COLORS.dim, fontSize: 14 }}>▶</div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

function ImpactSection() {
  return (
    <Section id="impact">
      <SectionLabel>Impact & scale</SectionLabel>
      <SectionTitle>Built for every stage,<br />every institution</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5rem", marginTop: "3rem" }}>
        {stats.map((s) => (
          <div key={s.label} style={{
            background: COLORS.card, border: `1px solid ${COLORS.border}`,
            borderRadius: 20, padding: "2rem", textAlign: "center",
            transition: "transform .2s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
            onMouseLeave={e => e.currentTarget.style.transform = ""}
          >
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "3rem", letterSpacing: "-0.04em", color: COLORS.accent, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: "0.9rem", fontWeight: 600, color: COLORS.text, marginTop: "0.8rem" }}>{s.label}</div>
            <div style={{ fontSize: "0.78rem", color: COLORS.muted, marginTop: 4 }}>{s.sub}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function CTASection({ onDemo }) {
  return (
    <Section style={{ background: COLORS.bg2, textAlign: "center" }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <SectionLabel>Get started</SectionLabel>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "2.8rem", letterSpacing: "-0.04em", color: COLORS.text, lineHeight: 1.1, marginBottom: "1.2rem" }}>
          Ready to make evaluation<br />
          <span style={{ color: COLORS.accent }}>actually fair?</span>
        </h2>
        <p style={{ color: COLORS.muted, fontSize: "1rem", lineHeight: 1.7, marginBottom: "2.5rem" }}>
          VAKYA deploys in days. Scalable from a single classroom to enterprise-wide recruitment operations.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <button onClick={onDemo} style={{
            background: COLORS.accent, color: "#fff", border: "none",
            padding: "0.9rem 2.2rem", borderRadius: 50, fontSize: "1rem",
            fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            boxShadow: "0 4px 30px rgba(108,99,255,0.4)", transition: "transform .15s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = ""}
          >Request a demo →</button>
          <button style={{
            background: "transparent", color: COLORS.text,
            border: `1px solid ${COLORS.border}`, padding: "0.9rem 2.2rem",
            borderRadius: 50, fontSize: "1rem", fontWeight: 500,
            cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
          }}>View documentation</button>
        </div>
      </div>
    </Section>
  );
}

function Modal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  if (!open) return null;
  return (
    <div onClick={e => { if (e.target === e.currentTarget) onClose(); }} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "center",
      backdropFilter: "blur(8px)", padding: "1rem",
    }}>
      <div style={{
        background: COLORS.bg2, border: `1px solid ${COLORS.border}`,
        borderRadius: 24, padding: "2.5rem", maxWidth: 480, width: "100%",
        position: "relative", boxShadow: "0 20px 80px rgba(0,0,0,0.6)",
      }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 20, background: "none", border: "none", color: COLORS.muted, fontSize: 20, cursor: "pointer" }}>✕</button>
        {!submitted ? (
          <>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.5rem", color: COLORS.text, marginBottom: 6 }}>Request a Demo</h3>
            <p style={{ fontSize: "0.87rem", color: COLORS.muted, marginBottom: "2rem" }}>We'll set up a personalized walkthrough within 24 hours.</p>
            {[
              { label: "Full name", type: "text", placeholder: "Aryan Mehta" },
              { label: "Email address", type: "email", placeholder: "aryan@institution.edu" },
              { label: "Organization", type: "text", placeholder: "IIM Bangalore" },
            ].map(f => (
              <div key={f.label} style={{ marginBottom: "1.2rem" }}>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 500, color: COLORS.muted, marginBottom: 6, letterSpacing: "0.03em" }}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} style={{
                  width: "100%", background: COLORS.bg3, border: `1px solid ${COLORS.border}`,
                  borderRadius: 10, padding: "0.65rem 1rem", fontSize: "0.9rem",
                  color: COLORS.text, fontFamily: "'DM Sans', sans-serif", outline: "none",
                }} />
              </div>
            ))}
            <div style={{ marginBottom: "1.4rem" }}>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 500, color: COLORS.muted, marginBottom: 6 }}>Use case</label>
              <select style={{
                width: "100%", background: COLORS.bg3, border: `1px solid ${COLORS.border}`,
                borderRadius: 10, padding: "0.65rem 1rem", fontSize: "0.9rem",
                color: COLORS.text, fontFamily: "'DM Sans', sans-serif", outline: "none",
              }}>
                <option>Education — student assessment</option>
                <option>Corporate — recruitment panel</option>
                <option>Training — communication coaching</option>
                <option>Research — behavioral analysis</option>
              </select>
            </div>
            <button onClick={() => setSubmitted(true)} style={{
              width: "100%", background: COLORS.accent, color: "#fff", border: "none",
              padding: "0.85rem", borderRadius: 50, fontSize: "0.95rem", fontWeight: 600,
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 4px 20px rgba(108,99,255,0.4)",
            }}>Submit request →</button>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "1.5rem 0" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.4rem", color: COLORS.text, marginBottom: 8 }}>You're on the list!</h3>
            <p style={{ color: COLORS.muted, fontSize: "0.9rem", lineHeight: 1.6, marginBottom: "1.5rem" }}>We'll reach out within 24 hours to schedule your personalized VAKYA demo.</p>
            <button onClick={onClose} style={{
              background: COLORS.accent, color: "#fff", border: "none",
              padding: "0.7rem 1.8rem", borderRadius: 50, fontSize: "0.9rem",
              fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            }}>Done</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Vakya() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #050510; font-family: 'DM Sans', sans-serif; }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.75)} }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #050510; }
        ::-webkit-scrollbar-thumb { background: #6c63ff44; border-radius: 3px; }
      `}</style>
      <Navbar onDemo={() => setDemoOpen(true)} />
      <Hero onDemo={() => setDemoOpen(true)} />
      <ProblemSection />
      <FeaturesSection />
      <PipelineSection />
      <ImpactSection />
      <CTASection onDemo={() => setDemoOpen(true)} />
      <footer style={{ background: COLORS.bg, borderTop: `1px solid ${COLORS.border}`, textAlign: "center", padding: "2rem", fontSize: "0.82rem", color: COLORS.dim }}>
        © 2025 VAKYA · Multimodal AI for Group Discussion Evaluation · Fair · Intelligent · Real-time
      </footer>
      <Modal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}