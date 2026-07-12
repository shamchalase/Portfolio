import React, { useEffect, useRef, useState } from "react";
import {
  Mail, Phone, MapPin, Download, ArrowRight, ArrowUpRight,
  BarChart3, Database, FileSpreadsheet, Code2, LineChart,
  GraduationCap, Award, ChevronDown, Menu, X, ExternalLink
} from "lucide-react";

const ACCENT = "#3E8EF7";
const ACCENT2 = "#22D3C5";

const skillGroups = [
  {
    icon: BarChart3,
    name: "Power BI",
    level: 85,
    tags: ["Interactive Dashboards", "DAX Basics", "Power Query"],
  },
  {
    icon: Code2,
    name: "Python",
    level: 78,
    tags: ["Pandas", "NumPy", "Matplotlib"],
  },
  {
    icon: Database,
    name: "SQL",
    level: 80,
    tags: ["MySQL", "Joins", "Aggregations"],
  },
  {
    icon: FileSpreadsheet,
    name: "Excel",
    level: 88,
    tags: ["Pivot Tables", "VLOOKUP", "Data Validation"],
  },
];

const projects = [
  {
    title: "Sales Performance Analysis",
    tool: "Power BI",
    desc: "Analyzed sales data to surface revenue trends and top-performing products, then built an interactive dashboard with KPIs and filters that made region- and category-wise performance easy to compare.",
    tags: ["Power BI", "DAX", "Data Modeling"],
  },
  {
    title: "Customer Data Analysis",
    tool: "Python",
    desc: "Cleaned and processed raw customer datasets with Pandas and NumPy, then ran exploratory analysis to uncover behavior patterns and visualized the findings with Matplotlib.",
    tags: ["Pandas", "NumPy", "Matplotlib"],
  },
  {
    title: "SQL-Based Business Insights",
    tool: "SQL",
    desc: "Wrote queries against relational databases using joins, group-by, and aggregate functions to extract and report on business data for management review.",
    tags: ["MySQL", "Joins", "Reporting"],
  },
];

const education = [
  { degree: "M.Sc.", school: "KTHM College, Nashik", period: "2022 – 2024", score: "64%" },
  { degree: "B.Sc.", school: "K.K. Wagh College, Nashik", period: "2019 – 2022", score: "CGPA 7.48" },
  { degree: "HSC", school: "Infinity Junior College, Dhule", period: "2018", score: "50.62%" },
  { degree: "SSC", school: "Kamlabai Girls High School, Dhule", period: "2016", score: "70.80%" },
];

const certifications = [
  "Online Training in Finance and Accounting — WNS Global Services",
  "Coordinated and participated in the Biospectra project",
  "Participated in the Chemiad competition",
];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .7s cubic-bezier(.16,1,.3,1) ${delay}s, transform .7s cubic-bezier(.16,1,.3,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function useTypewriter(words, speed = 70, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx % words.length];
    let timeout;
    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIdx((i) => i + 1);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIdx]);

  return text;
}

function NavBar({ active }) {
  const [open, setOpen] = useState(false);
  const links = ["about", "skills", "projects", "education", "contact"];
  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.navInner}>
          <a href="#top" style={styles.brand}>
            TN<span style={{ color: ACCENT2 }}>.</span>
          </a>
          <div className="nav-links-desktop" style={styles.navLinksDesktop}>
            {links.map((l) => (
              <a
                key={l}
                href={`#${l}`}
                style={{
                  ...styles.navLink,
                  color: active === l ? "#fff" : "#8892A6",
                }}
              >
                {l}
              </a>
            ))}
          </div>
          <a href="#contact" className="nav-cta-desktop" style={styles.navCta}>
            Let's talk <ArrowRight size={14} />
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="nav-menu-btn"
            style={styles.navMenuBtn}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {open && (
        <div style={styles.mobileMenu}>
          {links.map((l) => (
            <a key={l} href={`#${l}`} onClick={() => setOpen(false)} style={styles.mobileLink}>
              {l}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

export default function Portfolio() {
  const glowRef = useRef(null);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const move = (e) => {
      if (glowRef.current) {
        glowRef.current.style.left = e.clientX + "px";
        glowRef.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const sections = ["about", "skills", "projects", "education", "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const role = useTypewriter([
    "Data Analyst",
    "Power BI Developer",
    "Python for Data",
    "SQL Query Writer",
  ]);

  return (
    <div id="top" style={styles.page}>
      <style>{css}</style>
      <div ref={glowRef} style={styles.cursorGlow} />
      <div style={styles.bgGrid} />
      <div style={styles.bgOrb1} />
      <div style={styles.bgOrb2} />

      <NavBar active={active} />

      {/* HERO */}
      <header style={styles.hero} className="hero-grid">
        <div style={styles.heroInner}>
          <Reveal>
            <div style={styles.eyebrow}>
              <span style={styles.eyebrowDot} /> Open to entry-level data analyst roles
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 style={styles.h1}>
              Tejal Suresh<br />Navsare
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p style={styles.heroRole}>
              <span style={{ color: ACCENT2 }}>&gt;</span> {role}
              <span className="caret">|</span>
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p style={styles.heroSub}>
              I turn raw, messy data into dashboards and reports that people actually use to make
              decisions — with Power BI, Python, SQL and Excel as my toolkit.
            </p>
          </Reveal>
          <Reveal delay={0.32}>
            <div style={styles.heroBtns}>
              <a href="#projects" style={styles.btnPrimary}>
                View projects <ArrowRight size={16} />
              </a>
              <a href="#contact" style={styles.btnGhost}>
                Hire me
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div style={styles.heroContacts}>
              <a href="mailto:tejalnavsare@gmail.com" style={styles.heroContactItem}>
                <Mail size={15} /> tejalnavsare@gmail.com
              </a>
              <a href="tel:+919604431327" style={styles.heroContactItem}>
                <Phone size={15} /> +91 96044 31327
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <div style={styles.chartCard}>
            <div style={styles.chartCardHead}>
              <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "#8892A6" }}>
                revenue_by_region.pbix
              </span>
              <span style={styles.liveDot} /> live
            </div>
            <svg viewBox="0 0 320 160" style={{ width: "100%", height: 160 }}>
              <polyline
                points="0,120 40,100 80,110 120,70 160,85 200,45 240,60 280,25 320,35"
                fill="none"
                stroke={ACCENT}
                strokeWidth="2.5"
                className="draw-line"
              />
              <polyline
                points="0,120 40,100 80,110 120,70 160,85 200,45 240,60 280,25 320,35 320,160 0,160"
                fill="url(#areaGrad)"
                stroke="none"
                opacity="0.35"
              />
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={ACCENT} stopOpacity="0.5" />
                  <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
            <div style={styles.chartBars}>
              {[62, 40, 78, 55, 90, 33, 70].map((h, i) => (
                <div
                  key={i}
                  className="bar"
                  style={{ height: `${h}%`, animationDelay: `${i * 0.08 + 0.5}s` }}
                />
              ))}
            </div>
          </div>
        </Reveal>

        <a href="#about" style={styles.scrollHint}>
          <ChevronDown size={20} className="bounce" />
        </a>
      </header>

      {/* ABOUT */}
      <section id="about" style={styles.section}>
        <Reveal><p style={styles.kicker}>01 — About</p></Reveal>
        <Reveal delay={0.06}>
          <h2 style={styles.h2}>
            Motivated to find the story <span style={{ color: ACCENT2 }}>hiding in the data.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p style={styles.bodyText}>
            I'm an entry-level data analyst with hands-on experience across data cleaning, analysis
            and visualization. I like taking raw, unstructured data and turning it into something
            a manager can act on in thirty seconds — a dashboard, a query result, a clean pivot
            table. I'm looking for a role where I can keep sharpening that skill on real business
            problems.
          </p>
        </Reveal>
        <div style={styles.statGrid} className="stat-grid-3">
          {[
            { n: "4", label: "Tools mastered", sub: "Power BI · Python · SQL · Excel" },
            { n: "3", label: "Analyst projects", sub: "Sales, customer & SQL insights" },
            { n: "M.Sc.", label: "Latest qualification", sub: "KTHM College, Nashik" },
          ].map((s, i) => (
            <Reveal delay={0.1 + i * 0.08} key={s.label}>
              <div style={styles.statCard}>
                <div style={styles.statNum}>{s.n}</div>
                <div style={styles.statLabel}>{s.label}</div>
                <div style={styles.statSub}>{s.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={styles.section}>
        <Reveal><p style={styles.kicker}>02 — Skills</p></Reveal>
        <Reveal delay={0.06}>
          <h2 style={styles.h2}>The stack I analyze with.</h2>
        </Reveal>
        <div style={styles.skillGrid}>
          {skillGroups.map((s, i) => (
            <Reveal delay={0.08 + i * 0.07} key={s.name}>
              <div style={styles.skillCard} className="skill-card">
                <div style={styles.skillHead}>
                  <div style={styles.skillIconWrap}>
                    <s.icon size={20} color={ACCENT2} />
                  </div>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#8892A6" }}>
                    {s.level}%
                  </span>
                </div>
                <h3 style={styles.skillName}>{s.name}</h3>
                <div style={styles.progressTrack}>
                  <div
                    className="progress-fill"
                    style={{ "--target": `${s.level}%` }}
                  />
                </div>
                <div style={styles.skillTags}>
                  {s.tags.map((t) => (
                    <span key={t} style={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={styles.section}>
        <Reveal><p style={styles.kicker}>03 — Projects</p></Reveal>
        <Reveal delay={0.06}>
          <h2 style={styles.h2}>Data, cleaned up and made useful.</h2>
        </Reveal>
        <div style={styles.projectGrid}>
          {projects.map((p, i) => (
            <Reveal delay={0.08 + i * 0.09} key={p.title}>
              <div style={styles.projectCard} className="project-card">
                <div style={styles.projectTop}>
                  <span style={styles.projectTool}>{p.tool}</span>
                  <LineChart size={18} color="#8892A6" />
                </div>
                <h3 style={styles.projectTitle}>{p.title}</h3>
                <p style={styles.projectDesc}>{p.desc}</p>
                <div style={styles.skillTags}>
                  {p.tags.map((t) => (
                    <span key={t} style={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EDUCATION + CERTS */}
      <section id="education" style={styles.section}>
        <Reveal><p style={styles.kicker}>04 — Education</p></Reveal>
        <Reveal delay={0.06}>
          <h2 style={styles.h2}>Academic background.</h2>
        </Reveal>
        <div style={styles.eduTimeline}>
          {education.map((e, i) => (
            <Reveal delay={0.06 + i * 0.08} key={e.degree + e.period}>
              <div style={styles.eduRow}>
                <div style={styles.eduDotCol}>
                  <div style={styles.eduDot} />
                  {i !== education.length - 1 && <div style={styles.eduLine} />}
                </div>
                <div style={styles.eduContent}>
                  <div style={styles.eduTop}>
                    <GraduationCap size={16} color={ACCENT2} />
                    <span style={styles.eduDegree}>{e.degree}</span>
                    <span style={styles.eduPeriod}>{e.period}</span>
                  </div>
                  <p style={styles.eduSchool}>{e.school}</p>
                  <span style={styles.eduScore}>{e.score}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <h3 style={{ ...styles.h2, fontSize: 22, marginTop: 64, marginBottom: 20 }}>
            Certifications &amp; achievements
          </h3>
        </Reveal>
        <div style={styles.certGrid}>
          {certifications.map((c, i) => (
            <Reveal delay={0.1 + i * 0.07} key={c}>
              <div style={styles.certCard}>
                <Award size={16} color={ACCENT} />
                <span>{c}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ ...styles.section, paddingBottom: 40 }}>
        <Reveal><p style={styles.kicker}>05 — Contact</p></Reveal>
        <Reveal delay={0.06}>
          <h2 style={styles.h2}>
            Let's turn your data<br /><span style={{ color: ACCENT2 }}>into decisions.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <div style={styles.contactGrid}>
            <a href="mailto:tejalnavsare@gmail.com" style={styles.contactCard}>
              <Mail size={20} color={ACCENT2} />
              <div>
                <div style={styles.contactLabel}>Email</div>
                <div style={styles.contactValue}>tejalnavsare@gmail.com</div>
              </div>
              <ArrowUpRight size={16} style={{ marginLeft: "auto" }} color="#8892A6" />
            </a>
            <a href="tel:+919604431327" style={styles.contactCard}>
              <Phone size={20} color={ACCENT2} />
              <div>
                <div style={styles.contactLabel}>Phone</div>
                <div style={styles.contactValue}>+91 96044 31327</div>
              </div>
              <ArrowUpRight size={16} style={{ marginLeft: "auto" }} color="#8892A6" />
            </a>
            <div style={styles.contactCard}>
              <MapPin size={20} color={ACCENT2} />
              <div>
                <div style={styles.contactLabel}>Location</div>
                <div style={styles.contactValue}>Pune, Maharashtra, India</div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <footer style={styles.footer}>
        <span>© {new Date().getFullYear()} Tejal Navsare. Built with React.</span>
        <a href="#top" style={styles.backTop}>Back to top ↑</a>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    "--mono": "'JetBrains Mono', monospace",
    position: "relative",
    minHeight: "100vh",
    background: "#0A0E17",
    color: "#EDF1F7",
    fontFamily: "'Inter', system-ui, sans-serif",
    overflow: "hidden",
    isolation: "isolate",
  },
  cursorGlow: {
    position: "fixed",
    width: 420,
    height: 420,
    marginLeft: -210,
    marginTop: -210,
    borderRadius: "50%",
    background: `radial-gradient(circle, ${ACCENT}14 0%, transparent 70%)`,
    pointerEvents: "none",
    zIndex: 0,
    transition: "left .12s linear, top .12s linear",
  },
  bgGrid: {
    position: "absolute", inset: 0, zIndex: 0, opacity: 0.35,
    backgroundImage:
      "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
    backgroundSize: "48px 48px",
    maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 90%)",
  },
  bgOrb1: {
    position: "absolute", top: -120, right: -120, width: 480, height: 480, borderRadius: "50%",
    background: `radial-gradient(circle, ${ACCENT}22, transparent 70%)`, filter: "blur(10px)", zIndex: 0,
  },
  bgOrb2: {
    position: "absolute", top: 700, left: -160, width: 420, height: 420, borderRadius: "50%",
    background: `radial-gradient(circle, ${ACCENT2}18, transparent 70%)`, filter: "blur(10px)", zIndex: 0,
  },
  nav: {
    position: "sticky", top: 0, zIndex: 50,
    background: "rgba(10,14,23,0.7)", backdropFilter: "blur(14px)",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
  },
  navInner: {
    maxWidth: 1100, margin: "0 auto", padding: "16px 24px",
    display: "flex", alignItems: "center", justifyContent: "space-between",
  },
  brand: { fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 20, color: "#fff", textDecoration: "none" },
  navLinksDesktop: { display: "flex", gap: 28 },
  navLink: { textDecoration: "none", fontSize: 14, textTransform: "capitalize", transition: "color .2s" },
  navCta: {
    display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600,
    color: "#0A0E17", background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`,
    padding: "9px 16px", borderRadius: 999, textDecoration: "none",
  },
  navMenuBtn: { display: "none", background: "none", border: "none", color: "#fff", cursor: "pointer" },
  mobileMenu: { display: "flex", flexDirection: "column", padding: "8px 24px 20px", gap: 14, borderBottom: "1px solid rgba(255,255,255,0.06)" },
  mobileLink: { color: "#EDF1F7", textDecoration: "none", fontSize: 15, textTransform: "capitalize" },

  hero: {
    position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto",
    padding: "80px 24px 60px", minHeight: "88vh",
  },
  eyebrow: {
    display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "#9AA4B8",
    border: "1px solid rgba(255,255,255,0.1)", padding: "6px 14px", borderRadius: 999, marginBottom: 22,
    background: "rgba(255,255,255,0.03)",
  },
  eyebrowDot: { width: 6, height: 6, borderRadius: "50%", background: ACCENT2, boxShadow: `0 0 8px ${ACCENT2}` },
  h1: {
    fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(38px, 6vw, 64px)",
    lineHeight: 1.05, margin: "0 0 20px", letterSpacing: "-0.02em",
  },
  heroRole: {
    fontFamily: "var(--mono)", fontSize: 17, color: "#C8CEDB", margin: "0 0 18px", minHeight: 24,
  },
  heroSub: { fontSize: 16.5, lineHeight: 1.7, color: "#9AA4B8", maxWidth: 480, margin: "0 0 32px" },
  heroBtns: { display: "flex", gap: 14, marginBottom: 30, flexWrap: "wrap" },
  btnPrimary: {
    display: "inline-flex", alignItems: "center", gap: 8, background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`,
    color: "#0A0E17", fontWeight: 600, fontSize: 14.5, padding: "13px 24px", borderRadius: 12,
    textDecoration: "none", boxShadow: `0 0 24px ${ACCENT}33`,
  },
  btnGhost: {
    display: "inline-flex", alignItems: "center", gap: 8, color: "#EDF1F7", fontWeight: 600, fontSize: 14.5,
    padding: "13px 24px", borderRadius: 12, textDecoration: "none", border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.02)",
  },
  heroContacts: { display: "flex", gap: 24, flexWrap: "wrap" },
  heroContactItem: { display: "flex", alignItems: "center", gap: 7, fontSize: 13.5, color: "#8892A6", textDecoration: "none" },

  chartCard: {
    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 20, padding: 22, backdropFilter: "blur(10px)",
    boxShadow: `0 20px 60px -20px ${ACCENT}22`,
  },
  chartCardHead: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  liveDot: {
    width: 6, height: 6, borderRadius: "50%", background: "#2ECC71", display: "inline-block", marginRight: 4,
    boxShadow: "0 0 6px #2ECC71",
  },
  chartBars: { display: "flex", alignItems: "flex-end", gap: 8, height: 60, marginTop: 10 },

  scrollHint: {
    position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)",
    color: "#8892A6", textDecoration: "none",
  },

  section: { position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "90px 24px" },
  kicker: {
    fontFamily: "var(--mono)", fontSize: 12.5, letterSpacing: "0.08em", textTransform: "uppercase",
    color: ACCENT2, marginBottom: 14,
  },
  h2: {
    fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 600,
    lineHeight: 1.2, margin: "0 0 22px", letterSpacing: "-0.01em", maxWidth: 640,
  },
  bodyText: { fontSize: 16, lineHeight: 1.8, color: "#9AA4B8", maxWidth: 640, marginBottom: 44 },

  statGrid: {},
  statCard: {
    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "26px 22px",
  },
  statNum: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, fontWeight: 700, color: "#fff", marginBottom: 6 },
  statLabel: { fontSize: 14.5, fontWeight: 600, marginBottom: 4 },
  statSub: { fontSize: 12.5, color: "#8892A6" },

  skillGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 18 },
  skillCard: {
    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, padding: 22,
  },
  skillHead: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  skillIconWrap: {
    width: 40, height: 40, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
    background: "rgba(34,211,197,0.1)", border: "1px solid rgba(34,211,197,0.2)",
  },
  skillName: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 600, margin: "0 0 14px" },
  progressTrack: { height: 6, borderRadius: 999, background: "rgba(255,255,255,0.06)", overflow: "hidden", marginBottom: 16 },
  skillTags: { display: "flex", flexWrap: "wrap", gap: 8 },
  tag: {
    fontSize: 11.5, color: "#B7BFCF", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
    padding: "4px 10px", borderRadius: 999,
  },

  projectGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 },
  projectCard: {
    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, padding: 26,
    display: "flex", flexDirection: "column", gap: 12,
  },
  projectTop: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  projectTool: {
    fontFamily: "var(--mono)", fontSize: 11.5, color: ACCENT2, background: "rgba(34,211,197,0.1)",
    padding: "4px 10px", borderRadius: 999, border: "1px solid rgba(34,211,197,0.2)",
  },
  projectTitle: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 19, fontWeight: 600, margin: 0 },
  projectDesc: { fontSize: 14, lineHeight: 1.7, color: "#9AA4B8", margin: 0, flex: 1 },

  eduTimeline: { display: "flex", flexDirection: "column" },
  eduRow: { display: "flex", gap: 20 },
  eduDotCol: { display: "flex", flexDirection: "column", alignItems: "center" },
  eduDot: { width: 12, height: 12, borderRadius: "50%", background: ACCENT2, boxShadow: `0 0 10px ${ACCENT2}`, marginTop: 6 },
  eduLine: { width: 1, flex: 1, background: "rgba(255,255,255,0.1)", minHeight: 50 },
  eduContent: { paddingBottom: 32 },
  eduTop: { display: "flex", alignItems: "center", gap: 10, marginBottom: 6 },
  eduDegree: { fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16 },
  eduPeriod: { fontFamily: "var(--mono)", fontSize: 12.5, color: "#8892A6" },
  eduSchool: { fontSize: 14.5, color: "#B7BFCF", margin: "0 0 6px" },
  eduScore: {
    fontFamily: "var(--mono)", fontSize: 12, color: ACCENT2, background: "rgba(34,211,197,0.08)",
    padding: "3px 10px", borderRadius: 999,
  },

  certGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 },
  certCard: {
    display: "flex", alignItems: "center", gap: 12, background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "16px 18px", fontSize: 13.5, color: "#C8CEDB",
  },

  contactGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginTop: 8 },
  contactCard: {
    display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 20, textDecoration: "none", color: "#EDF1F7",
  },
  contactLabel: { fontSize: 12, color: "#8892A6", marginBottom: 2 },
  contactValue: { fontSize: 14.5, fontWeight: 500 },

  footer: {
    position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "24px 24px 40px",
    display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12.5, color: "#6A7387",
    borderTop: "1px solid rgba(255,255,255,0.06)", flexWrap: "wrap", gap: 12,
  },
  backTop: { color: "#8892A6", textDecoration: "none" },
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

* { box-sizing: border-box; }
a { -webkit-tap-highlight-color: transparent; }
.caret { animation: blink 1s step-end infinite; color: ${ACCENT2}; margin-left: 2px; }
@keyframes blink { 50% { opacity: 0; } }

.draw-line {
  stroke-dasharray: 500;
  stroke-dashoffset: 500;
  animation: draw 1.8s ease forwards .3s;
}
@keyframes draw { to { stroke-dashoffset: 0; } }

.bar {
  flex: 1;
  border-radius: 4px 4px 0 0;
  background: linear-gradient(180deg, ${ACCENT2}, ${ACCENT});
  transform: scaleY(0);
  transform-origin: bottom;
  animation: growBar .6s cubic-bezier(.16,1,.3,1) forwards;
}
@keyframes growBar { to { transform: scaleY(1); } }

.progress-fill {
  height: 100%;
  border-radius: 999px;
  width: 0;
  background: linear-gradient(90deg, ${ACCENT}, ${ACCENT2});
  animation: fillBar 1.2s cubic-bezier(.16,1,.3,1) forwards .2s;
}
@keyframes fillBar { to { width: var(--target); } }

.bounce { animation: bounce 2s ease-in-out infinite; }
@keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(6px); } }

.skill-card, .project-card { transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease; }
.skill-card:hover, .project-card:hover {
  transform: translateY(-4px);
  border-color: rgba(62,142,247,0.35);
  box-shadow: 0 16px 40px -16px rgba(62,142,247,0.25);
}

.hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 40px; align-items: center; }
.stat-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }

@media (max-width: 900px) {
  .hero-grid { grid-template-columns: 1fr !important; }
  .stat-grid-3 { grid-template-columns: 1fr !important; }
}
@media (max-width: 760px) {
  .nav-links-desktop, .nav-cta-desktop { display: none !important; }
  .nav-menu-btn { display: block !important; }
}

@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
}
`;