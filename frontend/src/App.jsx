import FamilyShield from "./components/FamilyShield";
import { useEffect, useState } from "react";
import {
  Activity, ArrowUpRight, Bell, BookOpen, Bot, ChevronRight,
  CircleHelp, FileText, HeartHandshake, Home, Languages,
  ShieldCheck, Sparkles, Users, WalletCards
} from "lucide-react";
import { getAIStatus, getHealth } from "./services/api";

const modules = [
  { icon: WalletCards, title: "FamilyShield", desc: "Estimate your family's life protection gap.", tag: "Calculator", color: "blue" },
  { icon: FileText, title: "PolicyLens AI", desc: "Understand policy benefits, terms and exclusions.", tag: "AI document assistant", color: "violet" },
  { icon: BookOpen, title: "Comprehension Loop", desc: "Check what you understood and learn what needs clarity.", tag: "Learning", color: "teal" },
  { icon: HeartHandshake, title: "FamilyContinuity", desc: "Organize policy details and claim-readiness steps.", tag: "Preparedness", color: "amber" },
];

export default function App() {
  const [backend, setBackend] = useState("Checking");
  const [ai, setAi] = useState(null);
  const [active, setActive] = useState("Overview");

  useEffect(() => {
    getHealth()
      .then(() => setBackend("Connected"))
      .catch(() => setBackend("Offline"));
    getAIStatus().then(setAi).catch(() => setAi(null));
  }, []);

  const nav = [
    { label: "Overview", icon: Home },
    { label: "FamilyShield", icon: ShieldCheck },
    { label: "PolicyLens AI", icon: FileText },
    { label: "Understanding", icon: BookOpen },
    { label: "FamilyContinuity", icon: Users },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><ShieldCheck size={23} /></div>
          <div><strong>BimaSaksham</strong><span>2047 · FAMILY PROTECTION</span></div>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          {nav.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${active === label ? "selected" : ""}`} onClick={() => setActive(label)}>
              <Icon size={18} /><span>{label}</span>{active === label && <ChevronRight size={15} className="nav-arrow" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><CircleHelp size={18}/><div><b>Need guidance?</b><span>Learn about life protection</span></div></div>
          <div className="profile"><div className="avatar">BS</div><div><b>Demo workspace</b><span>Prototype account</span></div></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> {active}</div>
          <div className="top-actions"><span className={`connection ${backend === "Connected" ? "online" : ""}`}><i/> API {backend}</span><button className="icon-button" aria-label="Notifications"><Bell size={18}/></button><div className="avatar small">BS</div></div>
        </header>

        
        
  {active === "FamilyShield" ? (
    <FamilyShield />
  ) : (
    <>
      <section className="welcome">
        <div>
          <div className="eyebrow">
            <Sparkles size={14} /> LIFE INSURANCE, MADE UNDERSTANDABLE
          </div>
          <h1>
            Good morning. <span>Let's protect what matters.</span>
          </h1>
          <p>
            A clearer way to understand your family's life protection
            needs and policy information.
          </p>
        </div>

        <div className="welcome-art">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-shield">
            <ShieldCheck size={48} />
          </div>
          <span className="float-dot dot-one" />
          <span className="float-dot dot-two" />
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <ShieldCheck size={19} />
          </div>
          <span>Protection assessment</span>
          <strong>Start here</strong>
          <small>Understand your family's needs</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon violet">
            <FileText size={19} />
          </div>
          <span>Policy understanding</span>
          <strong>AI-assisted</strong>
          <small>Answers grounded in your document</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon teal">
            <Languages size={19} />
          </div>
          <span>Accessible by design</span>
          <strong>Multilingual</strong>
          <small>Built for easier conversations</small>
        </div>
      </section>

      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR PROTECTION JOURNEY</span>
          <h2>Explore BimaSaksham</h2>
          <p>Four connected tools. One more informed protection journey.</p>
        </div>
        <button
          className="text-button"
          onClick={() => setActive("FamilyShield")}
        >
          Explore journey <ArrowUpRight size={16} />
        </button>
      </div>

      <section className="module-grid">
        {modules.map(({ icon: Icon, title, desc, tag, color }) => (
          <button
            className="module-card"
            key={title}
            onClick={() =>
              setActive(
                title === "Comprehension Loop" ? "Understanding" : title
              )
            }
          >
            <div className={`module-icon ${color}`}>
              <Icon size={21} />
            </div>
            <span className="module-tag">{tag}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
            <span className="module-link">
              Open module <ArrowUpRight size={15} />
            </span>
          </button>
        ))}
      </section>

      <section className="bottom-grid">
        <div className="insight-card">
          <div className="insight-icon">
            <Bot size={20} />
          </div>
          <div>
            <span className="eyebrow">OUR DIFFERENCE</span>
            <h3>Understanding before decisions.</h3>
            <p>
              BimaSaksham doesn't just display policy information.
              It helps people understand key terms, check their
              comprehension and find the source behind an answer.
            </p>
          </div>
        </div>

        <div className="system-card">
          <div className="system-title">
            <Activity size={17} /> System status
          </div>
          <div className="system-row">
            <span>Backend API</span>
            <b className={backend === "Connected" ? "status-good" : "status-muted"}>
              {backend}
            </b>
          </div>
          <div className="system-row">
            <span>AI provider</span>
            <b>{ai?.provider || "OpenAI"}</b>
          </div>
          <div className="system-row">
            <span>API key</span>
            <b>{ai?.api_key_configured ? "Configured" : "Not configured"}</b>
          </div>
          <div className="system-row">
            <span>Model</span>
            <b>{ai?.model_configured ? "Configured" : "Pending setup"}</b>
          </div>
        </div>
      </section>

      <footer>
        <span>BimaSaksham 2047</span>
        <span>Educational prototype · Not an insurance recommendation</span>
      </footer>
    </>
  )}
      </main>
    </div>
  );
}
