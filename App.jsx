import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Smartphone, BrainCircuit, Database, Globe2, Sparkles,
  ExternalLink, MapPin, GraduationCap, Terminal, Layers3
} from "lucide-react";

const projects = [
  {
    number: "01", name: "UPPAY", type: "WEB PLATFORM", tag: "Web development",
    description: "A payment-focused web platform with a clean user experience and a Node.js, Express and MongoDB foundation.",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
    note: "Payment integration currently in test mode.",
    icon: "₹", tone: "mint", link: "https://uppay.co.in"
  },
  {
    number: "02", name: "NearNow", type: "MOBILE • SOCIAL", tag: "Flutter development",
    description: "A location-based social experience that helps people discover nearby creators, reels and local events.",
    stack: ["Flutter", "Dart", "Firebase", "Cloudinary", "OpenStreetMap"],
    note: "Exploring location-first community experiences.",
    icon: "◎", tone: "blue"
  },
  {
    number: "03", name: "VoteNow", type: "MOBILE + ADMIN", tag: "Full-stack app",
    description: "A polling platform with a Flutter voter app and a browser-based admin panel for managing polls.",
    stack: ["Flutter", "Firebase Auth", "Firestore"],
    note: "Poll management and CRUD workflows.",
    icon: "✓", tone: "violet"
  },
  {
    number: "04", name: "DocuMind AI", type: "AI • RAG", tag: "AI / ML",
    description: "An experimental document question-answering project exploring retrieval-augmented generation workflows.",
    stack: ["Python", "Jupyter", "Gemini API", "RAG"],
    note: "Prototype / learning project.",
    icon: "✳", tone: "amber",
    link: "https://github.com/Prabhat2026/DocuMind-AI"
  }
];

const doors = [
  { id: "work", label: "Selected work", sub: "Things I've built", color: "door-blue", icon: "↗" },
  { id: "about", label: "About me", sub: "The person behind the code", color: "door-lilac", icon: "✳" },
  { id: "skills", label: "Toolbox", sub: "What I work with", color: "door-green", icon: "⌘" },
  { id: "journey", label: "My journey", sub: "Learning in progress", color: "door-orange", icon: "↗" }
];

const skills = [
  ["Languages", "C", "C++", "Java", "Python"],
  ["App development", "Flutter", "Dart", "Firebase"],
  ["Web development", "HTML", "CSS", "JavaScript", "Node.js", "Express"],
  ["Data & AI", "MongoDB", "Firestore", "AI / ML", "RAG"]
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDoor, setActiveDoor] = useState("");
  const go = (id) => {
    setActiveDoor(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <div className="grain" />
      <header className="nav wrap">
        <a className="brand" href="#top" aria-label="Prabhat Maurya home"><span className="brand-mark">P.</span><span>PRABHAT MAURYA</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[["work","Work"],["about","About"],["skills","Stack"],["journey","Journey"]].map(([id,label]) =>
            <button key={id} onClick={() => go(id)}>{label}</button>
          )}
          <a className="nav-cta" href="mailto:your.email@example.com">Let's talk <ArrowUpRight size={14}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.1}}>
              <span className="status-dot"/> AVAILABLE FOR INTERNSHIP OPPORTUNITIES
            </motion.div>
            <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:.2,duration:.7}}>
              I build digital<br/><span className="serif">experiences</span><span className="accent-dot">.</span>
            </motion.h1>
            <motion.p className="hero-lead" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}}>
              Hey, I'm <strong>Prabhat Maurya</strong> — a computer science student and developer turning ideas into useful web, mobile and AI-powered products.
            </motion.p>
            <motion.div className="hero-actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.65}}>
              <button className="button button-light" onClick={() => go("work")}>Explore my work <ArrowDownRight size={17}/></button>
              <a className="text-link" href="mailto:your.email@example.com">Get in touch <ArrowUpRight size={16}/></a>
            </motion.div>
            <div className="hero-meta">
              <span><MapPin size={14}/> Lucknow, India</span>
              <span><GraduationCap size={15}/> B.Tech CSE · SRMU</span>
            </div>
          </div>
          <motion.div className="hero-art" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{delay:.3,duration:.8}}>
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
            <div className="art-card portrait-card">
              <img className="hero-portrait" src="/images/prabhat.jpg" alt="Prabhat Maurya" />
              <div className="portrait-shade" />
              <div className="art-top"><span>DEVELOPER / 2026</span><span className="art-live">● ONLINE</span></div>
              <div className="art-bottom"><span>PRABHAT MAURYA<br/>BUILDING WITH CURIOSITY.</span><Code2 size={25}/></div>
            </div>
            <div className="float-chip chip-one"><Terminal size={14}/> &lt;code /&gt;</div>
            <div className="float-chip chip-two"><Sparkles size={14}/> ideas → products</div>
            <div className="art-caption">A little logic. A lot of curiosity.</div>
          </motion.div>
          <div className="hero-index"><span>SCROLL TO EXPLORE</span><span className="index-line"/></div>
        </section>

        <section className="door-section section wrap">
          <div className="section-kicker"><span>01 / THE SHORTCUT</span><span>CHOOSE A DOOR</span></div>
          <div className="door-heading"><h2>Curious? There's<br/><span className="serif">more behind the doors.</span></h2><p>Four ways to get to know what I do, how I think and what I'm learning.</p></div>
          <div className="doors">
            {doors.map((door, i) => <motion.button key={door.id} className={`door ${door.color} ${activeDoor===door.id?"selected":""}`} onClick={() => go(door.id)} whileHover={{y:-9}} whileTap={{scale:.98}}>
              <span className="door-number">0{i+1}</span><span className="door-symbol">{door.icon}</span><span className="door-label">{door.label}</span><span className="door-sub">{door.sub}</span><span className="door-arrow"><ArrowUpRight size={18}/></span>
            </motion.button>)}
          </div>
        </section>

        <section className="section work-section wrap" id="work">
          <div className="section-kicker"><span>02 / SELECTED WORK</span><span>BUILD • TEST • LEARN</span></div>
          <div className="section-title-row"><h2>Ideas made <span className="serif">tangible.</span></h2><p>A few projects from my journey so far. Each one taught me something new.</p></div>
          <div className="project-list">
            {projects.map((p) => <article className="project" key={p.name}>
              <div className={`project-visual ${p.tone}`}><span className="project-visual-no">{p.number} / 04</span><span className="project-glyph">{p.icon}</span><span className="project-visual-name">{p.name}</span><span className="project-visual-type">{p.type}</span></div>
              <div className="project-info"><div className="project-tag">{p.tag}</div><h3>{p.name}</h3><p>{p.description}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-foot"><span>{p.note}</span>{p.link ? <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}><ArrowUpRight size={19}/></a> : <span className="private-label">PROJECT DETAILS ↗</span>}</div></div>
            </article>)}
          </div>
        </section>

        <section className="section about-section wrap" id="about">
          <div className="section-kicker"><span>03 / A LITTLE ABOUT ME</span><span>STUDENT → BUILDER</span></div>
          <div className="about-grid">
            <div><h2>Not just writing code.<br/><span className="serif">Solving little problems.</span></h2></div>
            <div className="about-text"><p className="about-big">I'm a B.Tech Computer Science student at Shri Ramswaroop Memorial University, Lucknow.</p><p>I enjoy building things that people can actually use — from Flutter apps and web platforms to experiments with AI. I like learning by shipping projects, finding what breaks, and making it better.</p><p>Right now, I'm strengthening my software development fundamentals and looking for opportunities to learn with a team.</p><div className="socials"><a href="https://github.com/prabhat2026" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a><a href="https://linkedin.com/in/prabhat-maurya-223b0b368" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a></div></div>
          </div>
        </section>

        <section className="section skills-section wrap" id="skills">
          <div className="section-kicker"><span>04 / THE TOOLBOX</span><span>ALWAYS LEARNING</span></div>
          <div className="section-title-row"><h2>Tools of the <span className="serif">trade.</span></h2><p>Technologies I've worked with across coursework and personal projects.</p></div>
          <div className="skill-grid">{skills.map(([title,...items],i)=><div className="skill-card" key={title}><div className="skill-icon">{[<Code2/>,<Smartphone/>,<Globe2/>,<BrainCircuit/>][i]}</div><h3>{title}</h3><div className="tags">{items.map(x=><span key={x}>{x}</span>)}</div></div>)}</div>
          <div className="learning-note"><Sparkles size={16}/> Currently exploring stronger DSA, backend development and practical AI workflows.</div>
        </section>

        <section className="section journey-section wrap" id="journey">
          <div className="section-kicker"><span>05 / THE JOURNEY</span><span>IN PROGRESS</span></div>
          <div className="journey-grid"><h2>Still becoming.<br/><span className="serif">That's the point.</span></h2><div className="timeline">
            <div className="timeline-item"><span className="timeline-year">2026 — NOW</span><div><h3>Building & exploring</h3><p>Working on app, web and AI projects while growing software engineering fundamentals.</p></div></div>
            <div className="timeline-item"><span className="timeline-year">2024 — 2028</span><div><h3>B.Tech · Computer Science</h3><p>Shri Ramswaroop Memorial University, Lucknow.</p></div></div>
          </div></div>
        </section>

        <section className="contact-section wrap" id="contact">
          <div className="contact-glow"/>
          <div className="section-kicker"><span>06 / YOUR TURN</span><span>OPEN TO GOOD CONVERSATIONS</span></div>
          <h2>Got a project?<br/><span className="serif">Let's build it together.</span></h2>
          <p>Have an opportunity, an idea or just want to talk tech? My inbox is open.</p>
          <a className="button button-light" href="mailto:your.email@example.com">Say hello <ArrowUpRight size={17}/></a>
        </section>
      </main>

      <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark">P.</span><span>PRABHAT MAURYA</span></a><span>DESIGNED & BUILT WITH CURIOSITY © 2026</span><div><a href="https://github.com/prabhat2026" target="_blank" rel="noreferrer"><Github size={17}/></a><a href="https://linkedin.com/in/prabhat-maurya-223b0b368" target="_blank" rel="noreferrer"><Linkedin size={17}/></a><a href="mailto:your.email@example.com"><Mail size={17}/></a></div></footer>
    </div>
  );
}

export default App;