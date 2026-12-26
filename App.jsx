import React, { useState } from 'react';
import portraitUrl from './prabhat.jpg';
import profilePdf from './Prabhat-Maurya-Profile.pdf?url';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Smartphone, BrainCircuit, Database, Globe2, Sparkles, ExternalLink,
  MapPin, GraduationCap, Terminal, Layers3, Rocket, ChevronRight, Download,
  BriefcaseBusiness, Check, MousePointer2, CircleDot, Send, FileText
} from 'lucide-react';

const GITHUB = 'https://github.com/Prabhat2026';
const LINKEDIN = 'https://linkedin.com/in/prabhat-maurya-223b0b368';

const projects = [
  {
    number: '01', name: 'UPPAY', type: 'WEB PLATFORM', tag: 'Web development',
    description: 'A payment-focused web platform with a clean user experience and a Node.js, Express and MongoDB foundation.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'MongoDB'],
    note: 'Live website · Payment flow currently in test mode.', icon: '₹', tone: 'mint',
    live: 'https://uppay.co.in', liveLabel: 'Visit website'
  },
  {
    number: '02', name: 'NearNow', type: 'MOBILE • SOCIAL', tag: 'Flutter development',
    description: 'A location-based social app concept to discover nearby creators, short videos and local events.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Cloudinary', 'OpenStreetMap'],
    note: 'App project · Demo available on request.', icon: '◎', tone: 'blue'
  },
  {
    number: '03', name: 'VoteNow', type: 'MOBILE + ADMIN', tag: 'Full-stack app',
    description: 'A polling platform with a Flutter voter app and a browser-based admin panel for creating and managing polls.',
    stack: ['Flutter', 'Firebase Auth', 'Cloud Firestore'],
    note: 'Admin CRUD workflows implemented · Demo on request.', icon: '✓', tone: 'violet'
  },
  {
    number: '04', name: 'DocuMind AI', type: 'AI • RAG', tag: 'AI / ML',
    description: 'An experimental document question-answering project exploring retrieval-augmented generation workflows.',
    stack: ['Python', 'Jupyter', 'Gemini API', 'RAG'],
    note: 'Prototype / learning project.', icon: '✳', tone: 'amber',
    source: 'https://github.com/Prabhat2026/DocuMind-AI', sourceLabel: 'View source'
  },
  {
    number: '05', name: 'Student Management', type: 'CLOUD • AWS', tag: 'Cloud development',
    description: 'A student management project exploring AWS S3 storage and application workflows.',
    stack: ['AWS S3', 'Python', 'Web development'],
    note: 'Learning project.', icon: '▤', tone: 'pink',
    source: 'https://github.com/Prabhat2026/student-management-system', sourceLabel: 'View source'
  }
];

const doors = [
  { id: 'work', label: 'Selected work', sub: 'Things I have built', color: 'door-blue', icon: '↗', detail: 'PROJECTS' },
  { id: 'about', label: 'About me', sub: 'The person behind the code', color: 'door-lilac', icon: '✳', detail: 'MY STORY' },
  { id: 'skills', label: 'Toolbox', sub: 'What I work with', color: 'door-green', icon: '⌘', detail: 'TECH STACK' },
  { id: 'journey', label: 'My journey', sub: 'Always learning', color: 'door-orange', icon: '↗', detail: 'TIMELINE' }
];

const skills = [
  { title: 'Programming', icon: Code2, items: ['C', 'C++', 'Java', 'Python'] },
  { title: 'App development', icon: Smartphone, items: ['Flutter', 'Dart', 'Firebase'] },
  { title: 'Web development', icon: Globe2, items: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express'] },
  { title: 'Data & AI', icon: BrainCircuit, items: ['MongoDB', 'Firestore', 'AI / ML', 'RAG'] },
  { title: 'Cloud & tools', icon: Database, items: ['AWS S3', 'Git', 'GitHub', 'REST APIs'] }
];

function SectionKicker({ left, right }) {
  return <div className="section-kicker"><span>{left}</span><span>{right}</span></div>;
}

function Door({ door, index, onOpen }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div className="door-scene" style={{ perspective: 1000 }} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08, duration: 0.6 }}>
      <div className="door-frame">
        <div className="door-inside"><span className="inside-kicker">{door.detail}</span><span className="inside-glow">✦</span><span className="inside-open">OPEN<br/>THIS WAY</span></div>
        <motion.button className={`door-panel ${door.color}`} onClick={() => onOpen(door.id)} whileHover={reduceMotion ? {} : { rotateY: -43, x: 4 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 120, damping: 16 }} aria-label={`Open ${door.label} section`}>
          <span className="door-number">0{index + 1}</span>
          <span className="door-symbol">{door.icon}</span>
          <span className="door-label">{door.label}</span>
          <span className="door-sub">{door.sub}</span>
          <span className="door-knob" />
          <span className="door-arrow"><ArrowUpRight size={18}/></span>
        </motion.button>
      </div>
      <span className="door-caption">{door.detail} / 0{index + 1}</span>
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDoor, setActiveDoor] = useState('');
  const [copied, setCopied] = useState(false);

  const go = (id) => {
    setActiveDoor(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  const copyPortfolio = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = LINKEDIN;
    }
  };

  return (
    <div className="site-shell" id="top">
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <div className="space-scene" aria-hidden="true">
        <div className="space-grid"/>
        <div className="space-orb">
          <span className="orb-core"/>
          <span className="orb-ring orb-ring-a"/>
          <span className="orb-ring orb-ring-b"/>
          <span className="orb-ring orb-ring-c"/>
        </div>
        <div className="space-cube">
          <i className="cube-face cube-front"/><i className="cube-face cube-back"/>
          <i className="cube-face cube-right"/><i className="cube-face cube-left"/>
          <i className="cube-face cube-top"/><i className="cube-face cube-bottom"/>
        </div>
        <div className="space-dots"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
      </div>
      <div className="grain"/>
      <header className="nav wrap">
        <a className="brand" href="#top" aria-label="Prabhat Maurya home"><span className="brand-mark">P.</span><span>PRABHAT MAURYA</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {[['work','Work'],['about','About'],['skills','Stack'],['journey','Journey']].map(([id,label]) => <button key={id} onClick={() => go(id)}>{label}</button>)}
          <a className="nav-cta" href={LINKEDIN} target="_blank" rel="noreferrer">Let's connect <ArrowUpRight size={14}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero wrap">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}><span className="status-dot"/> OPEN TO INTERNSHIP OPPORTUNITIES</motion.div>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2, duration: .75 }}>I build digital<br/><span className="serif">experiences</span><span className="accent-dot">.</span></motion.h1>
            <motion.p className="hero-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .48 }}>Hey, I'm <strong>Prabhat Maurya</strong> — a B.Tech Computer Science student and developer turning ideas into useful web, mobile and AI-powered products.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .62 }}>
              <button className="button button-light" onClick={() => go('work')}>Explore my work <ArrowDownRight size={17}/></button>
              <a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">Connect with me <ArrowUpRight size={16}/></a>
            </motion.div>
            <div className="hero-meta"><span><MapPin size={14}/> Lucknow, India</span><span><GraduationCap size={15}/> B.Tech CSE · SRMU</span></div>
          </div>

          <motion.div className="hero-art" initial={{ opacity: 0, scale: .9, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .28, duration: .9 }}>
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-orbit orbit-three"/>
            <motion.div className="art-card portrait-card" whileHover={{ rotateY: -7, rotateX: 4, y: -7 }} transition={{ type: 'spring', stiffness: 150, damping: 16 }}>
              <img className="hero-portrait" src={portraitUrl} alt="Prabhat Maurya" />
              <div className="portrait-shade"/>
              <div className="art-top"><span>DEVELOPER / 2026</span><span className="art-live">● AVAILABLE</span></div>
              <div className="art-bottom"><span>PRABHAT MAURYA<br/>BUILDING WITH CURIOSITY.</span><Code2 size={25}/></div>
            </motion.div>
            <motion.div className="float-chip chip-one" animate={{ y: [0, -9, 0] }} transition={{ duration: 4, repeat: Infinity }}><Terminal size={14}/> &lt;code /&gt;</motion.div>
            <motion.div className="float-chip chip-two" animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity }}><Sparkles size={14}/> ideas → products</motion.div>
            <div className="art-caption">A little logic. A lot of curiosity.</div>
          </motion.div>
          <div className="hero-index"><span>SCROLL TO EXPLORE</span><span className="index-line"/><ArrowDown size={13}/></div>
        </section>

        <section className="door-section section wrap">
          <SectionKicker left="01 / THE SHORTCUT" right="CHOOSE A DOOR · HOVER TO OPEN"/>
          <div className="door-heading"><h2>Curious? There's<br/><span className="serif">more behind the doors.</span></h2><p>A small interactive journey through the things I build, the tools I use and the person behind the screen.</p></div>
          <div className="doors">{doors.map((door, i) => <Door key={door.id} door={door} index={i} onOpen={go}/>)}</div>
          <div className="door-hint"><MousePointer2 size={14}/> Hover over a door to swing it open. Click to explore.</div>
        </section>

        <section className="section work-section wrap" id="work">
          <SectionKicker left="02 / SELECTED WORK" right="BUILD • TEST • LEARN"/>
          <div className="section-title-row"><h2>Ideas made <span className="serif">tangible.</span></h2><p>A selection of projects from my learning journey — from mobile experiences to web platforms and AI experiments.</p></div>
          <div className="project-list">
            {projects.map((p, i) => <motion.article className="project" key={p.name} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .65, delay: i * .04 }}>
              <motion.div className={`project-visual ${p.tone}`} whileHover={{ rotateX: 3, rotateY: -4, scale: 1.015 }} transition={{ type: 'spring', stiffness: 160, damping: 18 }}>
                <span className="project-visual-no">{p.number} / 05</span><span className="project-orbit orbit-a"/><span className="project-orbit orbit-b"/><span className="project-glyph">{p.icon}</span><span className="project-visual-name">{p.name}</span><span className="project-visual-type">{p.type}</span>
              </motion.div>
              <div className="project-info"><div className="project-tag">{p.tag}</div><h3>{p.name}</h3><p>{p.description}</p><div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div><div className="project-foot"><span>{p.note}</span><div className="project-links">{p.live && <a href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={15}/> {p.liveLabel}</a>}{p.source && <a href={p.source} target="_blank" rel="noreferrer"><Github size={15}/> {p.sourceLabel}</a>}</div></div></div>
            </motion.article>)}
          </div>
          <div className="more-work"><span>More experiments and code live on GitHub.</span><a href={GITHUB} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={15}/></a></div>
        </section>

        <section className="section about-section wrap" id="about">
          <SectionKicker left="03 / A LITTLE ABOUT ME" right="STUDENT → BUILDER"/>
          <div className="about-grid"><div><h2>Not just writing code.<br/><span className="serif">Solving little problems.</span></h2></div><div className="about-text"><p className="about-big">I'm a B.Tech Computer Science student at Shri Ramswaroop Memorial University, Lucknow.</p><p>I enjoy building things people can actually use — from Flutter apps and web platforms to experiments with AI. I learn by making projects, finding what breaks and improving the experience.</p><p>My current focus is strengthening software engineering fundamentals, problem-solving and building production-minded projects. I'm looking for opportunities to learn, contribute and grow with a team.</p><div className="socials"><a href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a></div></div></div>
        </section>

        <section className="section skills-section wrap" id="skills">
          <SectionKicker left="04 / THE TOOLBOX" right="ALWAYS LEARNING"/>
          <div className="section-title-row"><h2>Tools of the <span className="serif">trade.</span></h2><p>Technologies I've explored through coursework, personal projects and hands-on experiments.</p></div>
          <div className="skill-grid">{skills.map(({ title, icon: Icon, items }, i) => <motion.div className="skill-card" key={title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }} whileHover={{ y: -5, borderColor: '#c8f36a66' }}><div className="skill-icon"><Icon size={20}/></div><h3>{title}</h3><div className="tags">{items.map(x => <span key={x}>{x}</span>)}</div></motion.div>)}</div>
          <div className="learning-note"><Sparkles size={16}/> Currently focused on DSA, backend development, cloud fundamentals and practical AI workflows.</div>
        </section>

        <section className="section journey-section wrap" id="journey">
          <SectionKicker left="05 / THE JOURNEY" right="IN PROGRESS"/>
          <div className="journey-grid"><div><h2>Still becoming.<br/><span className="serif">That's the point.</span></h2><p className="journey-intro">Every project, bug and new concept is another step forward.</p></div><div className="timeline">
            <div className="timeline-item"><span className="timeline-year">2026 — NOW</span><div><h3>Building & exploring</h3><p>Working on app, web and AI projects while strengthening software engineering fundamentals.</p></div></div>
            <div className="timeline-item"><span className="timeline-year">2024 — 2028</span><div><h3>B.Tech · Computer Science</h3><p>Shri Ramswaroop Memorial University, Lucknow · Expected graduation 2028.</p></div></div>
            <div className="timeline-item"><span className="timeline-year">NEXT MILESTONE</span><div><h3>Software engineering internship</h3><p>Looking to contribute to real products, learn from experienced developers and grow through collaboration.</p></div></div>
          </div></div>
        </section>

        <section className="resume-band wrap">
          <div className="resume-icon"><FileText size={25}/></div><div><span className="resume-kicker">A QUICK INTRODUCTION</span><h3>Want to know more about my work?</h3><p>Download a concise profile with my education, skills and selected projects.</p></div><a className="button button-outline" href={profilePdf} download>Download profile <Download size={16}/></a>
        </section>

        <section className="contact-section wrap" id="contact">
          <div className="contact-glow"/><SectionKicker left="06 / YOUR TURN" right="OPEN TO GOOD CONVERSATIONS"/>
          <h2>Got a project?<br/><span className="serif">Let's build it together.</span></h2><p>Have an opportunity, an idea or just want to talk tech? Reach out through LinkedIn or GitHub.</p>
          <div className="contact-actions"><a className="button button-light" href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17}/> Message on LinkedIn <ArrowUpRight size={16}/></a><a className="button button-outline" href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> View GitHub</a></div>
        </section>
      </main>

      <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark">P.</span><span>PRABHAT MAURYA</span></a><span>DESIGNED & BUILT WITH CURIOSITY © 2026</span><div className="footer-links"><a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><button onClick={copyPortfolio} aria-label="Copy portfolio link">{copied ? <Check size={17}/> : <Send size={16}/>}</button></div></footer>
    </div>
  );
}

export default App;
