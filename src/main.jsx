import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowUpRight, ExternalLink, Download, Github, Linkedin, Mail, MapPin, Smartphone,
  Layers3, Code2, Cpu, Workflow, ChevronDown, Sparkles, Sun, Moon
} from "lucide-react";
import "./styles.css";
import "./theme.css";

const skills = [
  { title: "iOS Development", items: ["Swift 6", "SwiftUI", "UIKit", "Combine", "Swift Concurrency", "XCTest"] },
  { title: "Architecture", items: ["MVVM","SOLID" ,"MVC", "Protocol-Oriented Programming", "Core Data", "Realm", "Dependency Injection"] },
  { title: "Apple Frameworks", items: ["Keychain", "SSL Pinning", "Apple Intelligence", "In-App Purchases"] },
  { title: "Real-time & Connectivity", items: ["WebRTC", "WebSockets", "BLE", "M2 Bluetooth Reader", "Audio Streaming"] },
  { title: "Services & SDKs", items: ["Jumio E-KYC", "Zoom SDK", "Salesforce Marketing Cloud", "Firebase", "Mixhalo"] },
  { title: "Payments & APIs", items: ["Stripe", "BBPOS WisePOS E", "Payment Gateways", "RESTful APIs"] }
];

const projects = [
  {
    number: "01", name: "WGS", type: "Enterprise · Events",
    description: "Built event experiences for the World Government Summit, connecting attendees and organisers through live communication and audio streaming.",
    tags: ["Zoom SDK", "Mixhalo", "Firebase", "iOS"],
    highlight: "Firebase alerts delivered at a 98% rate",
    link: "https://apps.apple.com/us/app/world-governments-summit/id1342551442"

  },
  {
    number: "02", name: "WGS Coordinator App", type: "Enterprise · Event Coordination",
    description: "Built a coordination app for World Government Summit organizers to manage assigned delegations and speakers, review the curated program, organize agendas, and connect participants.",
    tags: ["Delegate Management", "Speaker Coordination", "Event Agenda", "Networking"],
    link: "https://apps.apple.com/us/app/wgs-coordinator-app/id1539317617"
  },
  {
    number: "03", name: "deVere Catalyst", type: "Finance · Investing",
    description: "Developed an investment and savings platform with live portfolio updates, secure payments and recurring transactions.",
    tags: ["Swift", "REST APIs", "WebSockets", "Firebase Analytics"],
    link: "https://apps.apple.com/in/app/devere-investment-app/id1270205704"
     
  },
  {
    number: "04", name: "deVere Crypto", type: "Finance · Cryptocurrency",
    description: "Built a cryptocurrency trading app with real-time market data and secure API handling for fast, reliable updates.",
    tags: ["Swift", "WebSockets", "SSL Pinning", "REST APIs"]
  },
  {
    number: "05", name: "VIAPOS", type: "Retail · iPad Point of Sale",
    description: "Built an iPad ordering and restaurant management app with integrated payments, live order sync, QR ordering and cloud printing.",
    tags: ["UIKit", "MVVM", "Stripe", "BBPOS WisePOS E", "BLE", "WebSockets"]
  },
  {
    number: "06", name: "Delhi Darbar Restaurants", type: "Food & Drink · Restaurants",
    description: "Created a mobile presence for Delhi Darbar, presenting its Indian dining experience and restaurant locations in Costa Adeje and Puerto de la Cruz, Tenerife.",
    tags: ["iOS", "Restaurant", "Food & Drink", "Tenerife"],
    link: "https://apps.apple.com/us/app/delhi-darbar-restaurants/id1477145070"
  },
  {
    number: "07", name: "Free Little Minds", type: "Health & Fitness · Children's Wellness",
    description: "Developed a meditation app for children, with guided sessions led by a child narrator, age-based groups, and animated characters meditating alongside each session.",
    tags: ["Guided Meditation", "Children", "Age-Based Content", "In-App Purchases"],
    link: "https://apps.apple.com/au/app/free-little-minds/id1482513740"
  }
];

const experience = [
  {
    company: "eClerx", role: "Associate Process Manager", period: "Jan 2024 – Apr 2026",
    summary: "Built Swift, SwiftUI and MVVM apps for 20,000+ users; async/await reduced API response time by 40%, while Instruments-led memory profiling and structured error handling cut crashes by 25%. Integrated Zoom SDK and Mixhalo for 10,000+ event attendees."
  },
  {
    company: "Intelliquity Consulting Services Pvt Ltd", role: "Senior Software Engineer", period: "Mar 2022 – Aug 2023",
    summary: "Developed UIKit and MVVM apps for 20,000+ active users. Core Data migrations improved large-dataset load time by 35%; Jumio E-KYC achieved 99.9% verification accuracy and supported regulatory compliance, while Firebase notifications increased re-engagement by 18%."
  },
  {
    company: "Vibeosys Software Pvt Ltd", role: "Senior iOS Developer", period: "Jul 2021 – Mar 2022",
    summary: "Developed real-time applications using WebRTC, WebSockets and Realm; integrated Stripe with BBPOS WisePOS E over BLE, and built video and voice calling features."
  },
  {
    company: "Wama Technology", role: "iOS Developer", period: "Feb 2019 – May 2021",
    summary: "Delivered 5+ UIKit and MVC apps with in-app purchases, payment gateways, Core Location, push notifications and AVFoundation. Reusable components and modular architecture reduced development time by 30%."
  }
];

const education = [
  {
    qualification: "B.E. in Computer Science",
    institution: "Kavayitri Bahinabai Chaudhari North Maharashtra University",
    period: "2011 – 2015"
  },
  {
    qualification: "Diploma in Information Technology",
    institution: "S.S.V.P.S BSD Polytechnic",
    period: "2008 – 2011"
  }
];

const certifications = [
  { title: "eClerx GenAI Training Program", issuer: "eClerx" },
  { title: "Claude Code in Action", issuer: "Anthropic" },
  { title: "iOS Development Masterclass 2026", issuer: "SwiftUI · SwiftData · AI" }
];

const navigation = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" }
];

function Reveal({ children, delay = 0 }) {
  return <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay }}>{children}</motion.div>;
}

function App() {
  const [resumeDialogOpen, setResumeDialogOpen] = useState(false);
  const [resumeIntroComplete, setResumeIntroComplete] = useState(false);
  const [resumeSubmitting, setResumeSubmitting] = useState(false);
  const [resumeSubmitError, setResumeSubmitError] = useState("");
  const [resumeLocalPreview, setResumeLocalPreview] = useState(false);
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    return savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  });
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sectionElements = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    const updateActiveSection = () => {
      const passedSections = sectionElements.filter(section => section.getBoundingClientRect().top <= 160);
      setActiveSection(passedSections.at(-1)?.id ?? "");
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  useEffect(() => {
    if (!resumeDialogOpen) return undefined;
    const handleKeyDown = event => {
      if (event.key === "Escape") setResumeDialogOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [resumeDialogOpen]);

  async function handleResumeSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("form-name", "resume-request");

    if (import.meta.env.DEV) {
      setResumeLocalPreview(true);
      setResumeIntroComplete(true);
      return;
    }

    setResumeSubmitting(true);
    setResumeSubmitError("");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString()
      });
      if (!response.ok) throw new Error("Resume request submission failed");
      setResumeLocalPreview(false);
      setResumeIntroComplete(true);
    } catch {
      setResumeSubmitError("We couldn't send your details. Please try again.");
    } finally {
      setResumeSubmitting(false);
    }
  }

  return (
    <>
      <nav className="nav">
        <a className="brand" href="#home"><span className="brand-mark">RJ</span><span>Rakesh Jadhav</span></a>
        <div className="nav-links">
          {navigation.map(({ id, label }) => <a key={id} href={`#${id}`} className={activeSection === id ? "is-active" : ""} aria-current={activeSection === id ? "location" : undefined}>{label}</a>)}
        </div>
        <div className="nav-actions">
          <button className="theme-toggle" type="button" onClick={() => setTheme(current => current === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} aria-pressed={theme === "dark"} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            {theme === "dark" ? <Sun size={16}/> : <Moon size={16}/>}
          </button>
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
        </div>
      </nav>

      <main>
        <section className="hero section" id="home">
          <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
          <div className="hero-content">
            <Reveal>
              <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR SENIOR iOS OPPORTUNITIES</div>
              <p className="availability-note">Open to full-time roles and select freelance/contract projects.</p>
              <h1>Building thoughtful<br/><span className="gradient-text">iOS experiences.</span></h1>
              <p className="hero-copy">I'm Rakesh, a Senior iOS Developer with <strong>7 years of experience</strong> creating reliable, intuitive and scalable mobile applications using Swift and Apple's ecosystem.</p>
              <div className="hero-actions">
                <a className="button primary" href="#work">View My Work <ArrowUpRight size={17}/></a>
                <button className="button secondary" type="button" onClick={() => { setResumeIntroComplete(false); setResumeSubmitError(""); setResumeDialogOpen(true); }}><Download size={16}/> View Resume</button>
              </div>
              <div className="hero-meta"><span><MapPin size={15}/> Pune, India</span><span><Smartphone size={15}/> iOS · Swift · SwiftUI</span></div>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="hero-visual">
              <div className="avatar-scene">
                <div className="avatar-ring avatar-ring-outer" />
                <div className="avatar-ring avatar-ring-inner" />
                <div className="avatar-placeholder" role="img" aria-label="Illustrated avatar placeholder for Rakesh Jadhav">
                  <span className="avatar-monogram">RJ</span>
                  <span className="avatar-caption">Rakesh Jadhav</span>
                  <span className="avatar-role">Senior iOS Developer</span>
                </div>
                <span className="skill-float skill-float-swift">Swift</span>
                <span className="skill-float skill-float-swiftui">SwiftUI</span>
                <span className="skill-float skill-float-uikit">UIKit</span>
                <span className="skill-float skill-float-mvvm">MVVM</span>
                <span className="skill-float skill-float-webrtc">Concurrency</span>
                <span className="skill-float skill-float-ble">BLE</span>
              </div>
            </div>
          </Reveal>
          <a className="scroll-hint" href="#about"><ChevronDown size={17}/> SCROLL TO EXPLORE</a>
        </section>

        <section className="section about-section" id="about">
          <Reveal><div className="section-kicker">01 / ABOUT</div><div className="section-heading-row"><h2>Engineering with<br/><span className="muted">purpose and precision.</span></h2><p className="section-intro">I enjoy turning complex requirements into clean, useful mobile experiences, from the first screen to the details that make an app dependable in production.</p></div></Reveal>
          <div className="about-grid">
            <Reveal><div className="about-card about-main"><Sparkles className="card-icon" size={22}/><h3>Native iOS, built right.</h3><p>With 7 years in iOS development, I build consumer and enterprise apps focused on usability, performance, and reliability.</p><p>My toolkit includes Swift, SwiftUI, UIKit, MVVM, Combine, Swift Concurrency, and API integrations.</p></div></Reveal>
            <Reveal delay={0.1}><div className="stat-card"><span className="stat-number">7<span>+</span></span><span className="stat-label">Years in iOS development</span><div className="stat-line"/></div></Reveal>
            <Reveal delay={0.2}><div className="stat-card"><span className="stat-number">15<span>+</span></span><span className="stat-label">Production iOS applications</span><div className="stat-line"/></div></Reveal>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <Reveal><div className="section-kicker">02 / TOOLKIT</div><div className="section-heading-row"><h2>Tools of the<br/><span className="muted">trade.</span></h2><p className="section-intro">A practical toolkit for building polished interfaces, connecting services and keeping applications maintainable as they grow.</p></div></Reveal>
          <div className="skills-grid">
            {skills.map((group, i) => <Reveal key={group.title} delay={i * 0.06}><div className="skill-card"><div className="skill-card-top"><span className="skill-index">0{i + 1}</span><Code2 size={18}/></div><h3>{group.title}</h3><div className="tags">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></div></Reveal>)}
          </div>
        </section>

        <section className="section work-section" id="work">
          <Reveal><div className="section-kicker">03 / SELECTED WORK</div><div className="section-heading-row"><h2>Projects that<br/><span className="muted">make an impact.</span></h2><p className="section-intro">A selection of products and experiences I've helped bring to life across events, investing, digital assets and retail.</p></div></Reveal>
          <div className="projects-grid">
            {projects.map((project, i) => <Reveal key={project.number} delay={(i % 2) * 0.08}>
              <article className="project-card">
                <div className="project-top">
                  <span className="project-number">{project.number} / {String(projects.length).padStart(2, "0")}</span>
                  {project.link && <a className="project-arrow" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on the App Store`}><ExternalLink size={17}/></a>}
                </div>
                <div className="project-content">
                  <div className="project-type">{project.type}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  {project.highlight && <div className="project-highlight">{project.highlight}</div>}
                  <div className="tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            </Reveal>)}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <Reveal><div className="section-kicker">04 / EXPERIENCE</div><div className="section-heading-row"><h2>Where I've<br/><span className="muted">made a difference.</span></h2><p className="section-intro">Experience across product teams and client projects, contributing to native applications from implementation through release.</p></div></Reveal>
          <div className="timeline">{experience.map((item, i) => <Reveal key={item.company} delay={i * 0.08}><div className="timeline-item"><div className="timeline-marker"/><div className="timeline-date">{item.period}</div><div className="timeline-detail"><h3>{item.role}</h3><div className="company">{item.company}</div><p>{item.summary}</p></div></div></Reveal>)}</div>
        </section>

        <section className="section education-section" id="education">
          <Reveal><div className="section-kicker">05 / EDUCATION</div><div className="section-heading-row"><h2>Learning that<br/><span className="muted">shaped my craft.</span></h2><p className="section-intro">A foundation in computer science and information technology behind my work in native iOS development.</p></div></Reveal>
          <div className="timeline education-timeline">{education.map((item, i) => <Reveal key={item.qualification} delay={i * 0.08}><div className="timeline-item"><div className="timeline-marker"/><div className="timeline-date">{item.period}</div><div className="timeline-detail"><h3>{item.qualification}</h3><div className="company">{item.institution}</div></div></div></Reveal>)}</div>
        </section>

        <section className="section certification-section" id="certifications">
          <Reveal><div className="section-kicker">06 / CERTIFICATIONS</div><div className="section-heading-row"><h2>Training &<br/><span className="muted">certifications.</span></h2><p className="section-intro">Recent learning across generative AI and modern iOS development.</p></div></Reveal>
          <div className="certifications-grid">{certifications.map((certification, i) => <Reveal key={certification.title} delay={i * 0.06}><article className="certification-card"><div><div className="certification-index">0{i + 1}</div><h3>{certification.title}</h3><p>{certification.issuer}</p></div><a className="certification-link" href="#certifications" aria-disabled="true" title="Replace this placeholder with the certificate URL" onClick={event => event.preventDefault()}>Link <ArrowUpRight size={14}/></a></article></Reveal>)}</div>
        </section>

        <section className="section contact-section" id="contact">
          <Reveal><div className="contact-panel"><div className="contact-glow"/><div className="section-kicker">07 / CONTACT</div><h2>Have a good idea?<br/><span className="gradient-text">Let's build it.</span></h2><p>I'm open to conversations about Senior iOS Developer opportunities and interesting mobile products.</p><div className="contact-actions"><a className="button primary" href="mailto:jadhavrakesh6@gmail.com"><Mail size={16}/> Email me <ArrowUpRight size={16}/></a><a className="button secondary" href="https://www.linkedin.com/in/rakesh-jadhav-1a168879" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a className="button secondary" href="https://github.com/rakesh62" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a></div><div className="contact-location"><MapPin size={15}/> Pune, Maharashtra, India</div></div></Reveal></section>
      </main>
      {resumeDialogOpen && <div className="dialog-backdrop" onClick={event => { if (event.target === event.currentTarget) setResumeDialogOpen(false); }}><section className="resume-dialog" role="dialog" aria-modal="true" aria-labelledby="resume-dialog-title"><button className="dialog-close" type="button" onClick={() => setResumeDialogOpen(false)} aria-label="Close dialog">×</button><div className="section-kicker">BEFORE YOU CONTINUE</div><h2 id="resume-dialog-title">Quick intro before you view my resume</h2>{resumeIntroComplete ? <div className="resume-ready"><p aria-live="polite">{resumeLocalPreview ? "Local preview only: your details were not sent or emailed. On the deployed site, Netlify will process this request." : "Your introduction was submitted. You can now open the resume."}</p><a className="button primary" href="/Rakesh-Jadhav-iOS-Developer-Resume.pdf">Open resume <ExternalLink size={16}/></a></div> : <form name="resume-request" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleResumeSubmit}><input type="hidden" name="form-name" value="resume-request"/><div className="resume-honeypot" aria-hidden="true"><label>Leave this field empty<input name="bot-field" tabIndex="-1" autoComplete="off"/></label></div><p className="resume-notice">Your name and optional reason will be sent to {"jadhavrakesh6@gmail.com"} when this form is submitted.</p><label htmlFor="visitor-name">Your Name <span>*</span></label><input id="visitor-name" name="name" type="text" autoComplete="name" required autoFocus/><label htmlFor="visitor-reason">Company / Reason for visiting <span className="optional">(Optional)</span></label><input id="visitor-reason" name="reason" type="text" autoComplete="organization"/><p className="resume-submit-error" role="alert">{resumeSubmitError}</p><button className="button primary" type="submit" disabled={resumeSubmitting}>{resumeSubmitting ? "Sending..." : <>Continue to resume <ArrowUpRight size={16}/></>}</button></form>}</section></div>}
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">RJ</span><span>Rakesh Jadhav</span></a><span>Designed & built with care · © {new Date().getFullYear()}</span><a href="#home" className="back-top">Back to top ↑</a></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);