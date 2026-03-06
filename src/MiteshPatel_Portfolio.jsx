import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Certifications", "Contact"];

const SKILLS = {
  "Data & Analytics": ["Pandas", "NumPy", "Matplotlib", "EDA", "KPI Reporting", "Jupyter Notebook"],
  "ML & AI": ["Scikit-Learn", "TensorFlow", "Keras", "BERT / FinBERT", "XGBoost", "Random Forest", "LSTM / ANN / CNN", "NLP (NLTK, SpaCy)"],
  "Cloud & Big Data": ["AWS (S3, EC2, Glue, Athena)", "Apache Spark / PySpark", "Databricks", "Snowflake", "ETL/ELT Pipelines"],
  "Statistical Methods": ["Regression Analysis", "Hypothesis Testing", "Time Series (ARIMA, Prophet)", "Clustering", "Causal Inference"],
  "Full Stack": ["React / Next.js", "Node.js / Express", "MongoDB", "PostgreSQL", "GraphQL", "Redux"],
};

const PROJECTS = [
  {
    title: "Hybrid ARIMA-LSTM & FinBERT Stock Prediction",
    tags: ["Python", "TensorFlow", "Keras", "Streamlit", "NLP"],
    desc: "Real-time stock prediction system combining ARIMA, LSTM, and FinBERT sentiment analysis on 5+ years of TSLA data. Achieved 32% lower RMSE vs. ARIMA and 65% directional accuracy.",
    stats: ["32% ↓ RMSE vs ARIMA", "17% ↓ RMSE vs LSTM", "65% Directional Accuracy"],
    color: "#00e5ff",
  },
  {
    title: "AWS SleepHealth Glue ETL Pipeline",
    tags: ["PySpark", "AWS Glue", "Athena", "S3", "SQL"],
    desc: "End-to-end ETL data pipeline using AWS Glue, S3, and Athena. Automated schema discovery with Glue Crawler and optimized storage with Parquet format for fast, cost-efficient queries.",
    stats: ["Full ETL Automation", "Parquet Optimization", "SQL via Athena"],
    color: "#ff6b35",
  },
  {
    title: "Medical Insurance Cost Prediction",
    tags: ["Scikit-Learn", "Pandas", "NumPy", "Pickle"],
    desc: "Regression models predicting medical insurance costs from demographic/lifestyle data. Random Forest achieved R² = 0.95, outperforming Linear Regression on 2,772 records.",
    stats: ["R² = 0.95", "2,772 Records", "80/20 Train-Test Split"],
    color: "#7c3aed",
  },
  {
    title: "Employee Management System (EMS)",
    tags: ["ReactJS", "Redux", "NodeJS", "ExpressJS", "MongoDB"],
    desc: "Full-stack EMS with order handling, menu customization, KOT/invoice generation, real-time updates, and responsive UIs for admins and staff. Built for a production client.",
    stats: ["Real-time Updates", "Scalable REST APIs", "Client Deployed"],
    color: "#10b981",
  },
];

const CERTIFICATIONS = [
  { name: "AWS Certified Cloud Practitioner", icon: "☁️" },
  { name: "Complete Data Science, ML, DL & NLP Bootcamp 2025", icon: "🤖" },
  { name: "Machine Learning Foundations: Statistics", icon: "📊" },
  { name: "Databricks Lakehouse Fundamentals", icon: "🔷" },
];

const STATS = [
  { value: "3+", label: "Years Experience" },
  { value: "4+", label: "ML Projects" },
  { value: "95%", label: "Random Forest R²" },
  { value: "65%", label: "Stock Direction Accuracy" },
];

function useIntersection(ref, threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return visible;
}

function Section({ id, children, className = "" }) {
  const ref = useRef(null);
  const visible = useIntersection(ref);
  return (
    <section
      id={id}
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
      }}
    >
      {children}
    </section>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState("Data & Analytics");
  const [typed, setTyped] = useState("");

  const roles = ["Data Scientist", "ML Engineer", "Full Stack Developer", "Cloud Architect"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), 80);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), 45);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setRoleIdx(i => (i + 1) % roles.length);
    }
    setTyped(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map(l => l.toLowerCase());
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#060912", color: "#e2e8f0", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;700&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #060912; }
        ::-webkit-scrollbar-thumb { background: #00e5ff55; border-radius: 3px; }
        .nav-link { cursor: pointer; font-size: 0.9rem; font-weight: 500; letter-spacing: 0.04em; transition: color 0.2s; padding: 6px 2px; border-bottom: 2px solid transparent; }
        .nav-link:hover { color: #00e5ff; }
        .nav-link.active { color: #00e5ff; border-bottom-color: #00e5ff; }
        .skill-tag { background: rgba(0,229,255,0.08); border: 1px solid rgba(0,229,255,0.2); border-radius: 20px; padding: 6px 14px; font-size: 0.82rem; color: #a5f3fc; transition: all 0.2s; display: inline-block; margin: 4px; }
        .skill-tag:hover { background: rgba(0,229,255,0.18); transform: translateY(-2px); }
        .card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s; }
        .card:hover { transform: translateY(-6px); border-color: rgba(0,229,255,0.3); box-shadow: 0 20px 60px rgba(0,229,255,0.08); }
        .btn { display: inline-block; padding: 12px 28px; border-radius: 8px; font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: all 0.2s; border: none; letter-spacing: 0.03em; }
        .btn-primary { background: #00e5ff; color: #060912; }
        .btn-primary:hover { background: #5eead4; box-shadow: 0 0 30px rgba(0,229,255,0.35); transform: translateY(-2px); }
        .btn-outline { background: transparent; color: #00e5ff; border: 1.5px solid #00e5ff; }
        .btn-outline:hover { background: rgba(0,229,255,0.1); transform: translateY(-2px); }
        .section-title { font-family: 'Syne', sans-serif; font-size: clamp(2rem, 4vw, 2.8rem); font-weight: 800; }
        .accent { color: #00e5ff; }
        .grid-bg { background-image: linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px); background-size: 60px 60px; }
        .tag { font-size: 0.75rem; padding: 3px 10px; border-radius: 20px; font-weight: 500; }
        .stat-card { text-align: center; padding: 28px 20px; }
        .stat-num { font-family: 'Syne', sans-serif; font-size: 2.4rem; font-weight: 800; color: #00e5ff; }
        .cursor { animation: blink 1s step-end infinite; }
        @keyframes blink { 50% { opacity: 0; } }
        .tab-btn { padding: 8px 18px; border-radius: 30px; border: 1.5px solid rgba(255,255,255,0.12); background: transparent; color: #94a3b8; font-size: 0.85rem; cursor: pointer; transition: all 0.2s; font-family: 'DM Sans', sans-serif; }
        .tab-btn.active, .tab-btn:hover { background: rgba(0,229,255,0.12); border-color: #00e5ff; color: #00e5ff; }
        .project-stat { font-size: 0.78rem; padding: 4px 10px; border-radius: 6px; font-weight: 600; }
        @media (max-width: 768px) {
          .mobile-hide { display: none !important; }
          .mobile-show { display: flex !important; }
          .hero-grid { flex-direction: column !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, backdropFilter: "blur(16px)", background: "rgba(6,9,18,0.85)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.25rem", color: "#00e5ff", cursor: "pointer" }} onClick={() => scrollTo("home")}>
            M<span style={{ color: "#fff" }}>.</span>Patel
          </div>
          <div className="mobile-hide" style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <span key={l} className={`nav-link ${activeSection === l.toLowerCase() ? "active" : ""}`} onClick={() => scrollTo(l.toLowerCase())} style={{ color: activeSection === l.toLowerCase() ? "#00e5ff" : "#94a3b8" }}>
                {l}
              </span>
            ))}
          </div>
          <button className="mobile-show" style={{ display: "none", background: "none", border: "none", color: "#00e5ff", fontSize: "1.5rem", cursor: "pointer" }} onClick={() => setMenuOpen(m => !m)}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
        {menuOpen && (
          <div style={{ background: "#0d1120", padding: "16px 5%", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: 16 }}>
            {NAV_LINKS.map(l => (
              <span key={l} style={{ cursor: "pointer", color: activeSection === l.toLowerCase() ? "#00e5ff" : "#94a3b8", fontWeight: 500 }} onClick={() => scrollTo(l.toLowerCase())}>{l}</span>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="grid-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 5% 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", right: "8%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "15%", left: "5%", width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%" }}>
          <div className="hero-grid" style={{ display: "flex", alignItems: "center", gap: 60, justifyContent: "space-between" }}>
            <div style={{ flex: 1, maxWidth: 620 }}>
              <div style={{ display: "inline-block", background: "rgba(0,229,255,0.1)", border: "1px solid rgba(0,229,255,0.25)", borderRadius: 20, padding: "5px 16px", fontSize: "0.82rem", color: "#00e5ff", marginBottom: 24, letterSpacing: "0.08em", fontWeight: 600 }}>
                👋 OPEN TO OPPORTUNITIES
              </div>
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.4rem, 5.5vw, 4rem)", fontWeight: 800, lineHeight: 1.12, marginBottom: 16 }}>
                Hi, I'm <span style={{ color: "#00e5ff" }}>Mitesh</span><br />Patel
              </h1>
              <div style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)", color: "#94a3b8", marginBottom: 28, fontWeight: 500, minHeight: "2rem" }}>
                <span style={{ color: "#e2e8f0" }}>{typed}</span>
                <span className="cursor" style={{ color: "#00e5ff" }}>|</span>
              </div>
              <p style={{ color: "#64748b", lineHeight: 1.75, marginBottom: 36, fontSize: "1rem", maxWidth: 520 }}>
                MS Computer Science @ University of Bridgeport. I build ML pipelines, predictive models, and full-stack data products. From LSTM stock predictors to AWS ETL pipelines — I turn raw data into real insights.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <button className="btn btn-primary" onClick={() => scrollTo("projects")}>View Projects</button>
                <button className="btn btn-outline" onClick={() => scrollTo("contact")}>Get In Touch</button>
              </div>
              <div style={{ display: "flex", gap: 24, marginTop: 40 }}>
                {[["💼", "linkedin.com/in/mitesh2311", "https://linkedin.com/in/mitesh2311"], ["🐙", "github.com/miteshpatel2311", "https://github.com/miteshpatel2311"], ["📧", "patelmitesh2311@gmail.com", "mailto:patelmitesh2311@gmail.com"]].map(([icon, label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ color: "#64748b", fontSize: "0.8rem", textDecoration: "none", display: "flex", alignItems: "center", gap: 6, transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#00e5ff"} onMouseLeave={e => e.currentTarget.style.color = "#64748b"}>
                    <span>{icon}</span>
                  </a>
                ))}
              </div>
            </div>
            <div style={{ flex: "0 0 auto", position: "relative" }}>
              <div style={{ width: 280, height: 280, borderRadius: "50%", background: "linear-gradient(135deg, rgba(0,229,255,0.15), rgba(124,58,237,0.15))", border: "2px solid rgba(0,229,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "7rem", boxShadow: "0 0 80px rgba(0,229,255,0.12)", position: "relative" }}>
                <span style={{ filter: "drop-shadow(0 0 20px rgba(0,229,255,0.4))" }}>👨‍💻</span>
                <div style={{ position: "absolute", inset: -12, borderRadius: "50%", border: "1px dashed rgba(0,229,255,0.2)", animation: "spin 20s linear infinite" }} />
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <Section id="about" style={{ padding: "80px 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 20, marginBottom: 80 }}>
            {STATS.map(s => (
              <div key={s.label} className="card stat-card">
                <div className="stat-num">{s.value}</div>
                <div style={{ color: "#64748b", fontSize: "0.85rem", marginTop: 6 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <div style={{ color: "#00e5ff", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.1em", marginBottom: 12 }}>ABOUT ME</div>
              <h2 className="section-title" style={{ marginBottom: 24 }}>Building intelligence from <span className="accent">data</span></h2>
              <p style={{ color: "#64748b", lineHeight: 1.8, marginBottom: 16 }}>
                I'm a Computer Science graduate student at the University of Bridgeport (GPA 3.4/4), specializing in machine learning, data engineering, and cloud-native solutions.
              </p>
              <p style={{ color: "#64748b", lineHeight: 1.8, marginBottom: 16 }}>
                With a background in full-stack development at TechStaunch Software Solutions, I've migrated large-scale platforms, built ETL pipelines on AWS, and deployed ML models from research to production.
              </p>
              <p style={{ color: "#64748b", lineHeight: 1.8 }}>
                Currently serving as a Teaching Assistant at UoB, where I support data governance initiatives and guide students in emerging technologies.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[["🎓", "Education", "MS Computer Science, University of Bridgeport (2024–2025)"], ["💼", "Experience", "Full Stack Developer at TechStaunch · TA at UoB"], ["📍", "Location", "Bridgeport, United States"], ["📞", "Phone", "+1 (860) 514-1927"]].map(([icon, label, value]) => (
                <div key={label} className="card" style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ fontSize: "1.4rem" }}>{icon}</span>
                  <div>
                    <div style={{ fontSize: "0.75rem", color: "#64748b", marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: "0.9rem", fontWeight: 500 }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" style={{ padding: "80px 5%", background: "rgba(0,229,255,0.02)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ color: "#00e5ff", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.1em", marginBottom: 12 }}>TECHNICAL EXPERTISE</div>
            <h2 className="section-title">Skills & <span className="accent">Technologies</span></h2>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 36 }}>
            {Object.keys(SKILLS).map(tab => (
              <button key={tab} className={`tab-btn ${activeSkillTab === tab ? "active" : ""}`} onClick={() => setActiveSkillTab(tab)}>{tab}</button>
            ))}
          </div>
          <div className="card" style={{ padding: 32, textAlign: "center", minHeight: 120 }}>
            {SKILLS[activeSkillTab].map(skill => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" style={{ padding: "80px 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ color: "#00e5ff", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.1em", marginBottom: 12 }}>PORTFOLIO</div>
            <h2 className="section-title">Featured <span className="accent">Projects</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {PROJECTS.map((p) => (
              <div key={p.title} className="card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 16, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${p.color}, transparent)` }} />
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.tags.map(t => (
                    <span key={t} className="tag" style={{ background: `${p.color}15`, color: p.color, border: `1px solid ${p.color}30` }}>{t}</span>
                  ))}
                </div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem", fontWeight: 700, lineHeight: 1.4 }}>{p.title}</h3>
                <p style={{ color: "#64748b", fontSize: "0.875rem", lineHeight: 1.7, flex: 1 }}>{p.desc}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {p.stats.map(s => (
                    <span key={s} className="project-stat" style={{ background: `${p.color}10`, color: p.color }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CERTIFICATIONS */}
      <Section id="certifications" style={{ padding: "80px 5%", background: "rgba(0,229,255,0.02)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ color: "#00e5ff", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.1em", marginBottom: 12 }}>CREDENTIALS</div>
            <h2 className="section-title">Certifi<span className="accent">cations</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {CERTIFICATIONS.map(c => (
              <div key={c.name} className="card" style={{ padding: "28px 24px", display: "flex", alignItems: "center", gap: 18 }}>
                <div style={{ fontSize: "2rem", flexShrink: 0 }}>{c.icon}</div>
                <div style={{ fontWeight: 500, fontSize: "0.9rem", lineHeight: 1.4 }}>{c.name}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" style={{ padding: "80px 5% 100px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <div style={{ color: "#00e5ff", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.1em", marginBottom: 12 }}>GET IN TOUCH</div>
          <h2 className="section-title" style={{ marginBottom: 20 }}>Let's <span className="accent">Connect</span></h2>
          <p style={{ color: "#64748b", lineHeight: 1.8, marginBottom: 40, fontSize: "1rem" }}>
            I'm actively seeking data science, ML engineering, and full-stack roles. Whether you have an opportunity, a project, or just want to chat about AI — my inbox is open.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", marginBottom: 48 }}>
            <a href="mailto:patelmitesh2311@gmail.com" className="btn btn-primary" style={{ textDecoration: "none" }}>✉️ Send Email</a>
            <a href="https://linkedin.com/in/mitesh2311" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ textDecoration: "none" }}>LinkedIn</a>
            <a href="https://github.com/miteshpatel2311" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ textDecoration: "none" }}>GitHub</a>
          </div>
          <div className="card" style={{ padding: 24, display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" }}>
            {[["📧", "patelmitesh2311@gmail.com"], ["📱", "+1 (860) 514-1927"]].map(([icon, text]) => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: 10, color: "#94a3b8", fontSize: "0.9rem" }}>
                <span>{icon}</span><span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "24px 5%", textAlign: "center", color: "#374151", fontSize: "0.85rem" }}>
        © {new Date().getFullYear()} Mitesh Patel · Built with React & TypeScript
      </footer>
    </div>
  );
}
