import React, { useEffect, useState } from "react";
import "./App.css";
import Typewriter from "typewriter-effect";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaArrowUp,
  FaBars,
  FaBrain,
  FaCode,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaRocket,
  FaTimes,
} from "react-icons/fa";
import profilePic from "./profile.jpg";

const PUBLIC_URL = process.env.PUBLIC_URL;
const EMAIL = "yaramalasandeepreddy04@gmail.com";

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhatIDo />
        <Skills />
        <Experience />
        <Certificates />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <button
        className={`back-to-top ${showScrollTop ? "visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        type="button"
      >
        <FaArrowUp />
      </button>
    </div>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const links = [
    ["About", "about"],
    ["Skills", "skills"],
    ["Experience", "experience"],
    ["Certificates", "certificates"],
    ["Projects", "projects"],
    ["Achievements", "achievements"],
    ["Contact", "contact"],
  ];

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="container navbar-inner">
        <a className="navbar-brand" href="#home" onClick={closeMenu}>SANDEEP</a>
        <button
          className="navbar-toggler"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <div className={`nav-collapse ${menuOpen ? "open" : ""}`}>
          <ul className="navbar-nav">
            {links.map(([label, id]) => (
              <li key={id}><a className="nav-link" href={`#${id}`} onClick={closeMenu}>{label}</a></li>
            ))}
            <li>
              <a className="resume-btn" href={`${PUBLIC_URL}/main_resume.pdf`} download>
                <FaDownload /> Download Software Engineering Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header id="home" className="hero-section">
      <div className="container hero-container">
        <div data-aos="zoom-in">
          <img src={profilePic} alt="Sandeep Reddy" className="profile-pic" />
        </div>
        <div data-aos="fade-up" data-aos-delay="120">
          <h1 className="hero-title">Hi, I'm <span>Sandeep Reddy</span></h1>
          <div className="hero-sub">
            <Typewriter
              options={{
                strings: [
                  "Building end-to-end scalable systems & AI/ML workflows",
                  "Final-Year B.Tech CSE | 9.48 CGPA | Class of 2027",
                  "Flipkart GRiD 8.0 National Semi-Finalist | 1,000+ DSA Solved",
                ],
                autoStart: true,
                loop: true,
                delay: 40,
                deleteSpeed: 20,
              }}
            />
          </div>
          <div className="hero-actions">
            <a className="hero-btn hero-btn-outline" href="#projects">Explore Projects</a>
            <a className="hero-btn hero-btn-primary" href={`${PUBLIC_URL}/main_resume.pdf`} download>
              <FaDownload /> Download Software Engineering Resume
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="container section-block">
      <div className="about-grid">
        <div data-aos="fade-right">
          <h2 className="section-title">About Me</h2>
          <p className="about-text">
            Final-year Computer Science and Engineering undergraduate (Class of May 2027,
            CGPA: 9.48/10.0) at Vardhaman College of Engineering focused on backend engineering,
            full-stack development, data engineering, and applied AI/ML.
          </p>
          <p className="about-text">
            I enjoy building reliable, production-ready systems using Java (Spring Boot),
            Python (FastAPI), SQL/PostgreSQL, React, and Docker—from containerized explainable
            AI pipelines to scalable civic governance platforms.
          </p>
          <p className="about-text">
            I am a Flipkart GRiD 8.0 National Semi-Finalist with 1,000+ algorithmic problems
            solved, actively seeking software engineering, data engineering, and AI/ML roles.
          </p>
          <div className="education">
            <h5>Education</h5>
            <ul>
              <li>🎓 <strong>Vardhaman College of Engineering</strong> — B.Tech in Computer Science & Engineering | CGPA: 9.48/10.0 | Zero Backlogs | Aug 2023 – May 2027</li>
              <li>🎓 <strong>Sri Chaitanya Junior College</strong> — Intermediate, MPC | 97.2% (9.72/10) | Jun 2021 – Apr 2023</li>
              <li>🎓 <strong>Telangana Grammar School</strong> — 10th Class | GPA: 10.0/10</li>
            </ul>
          </div>
        </div>
        <div data-aos="fade-left">
          <div className="card-glass quick-stats">
            <h5>Quick Stats</h5>
            <div className="stats-row">
              <Stat value="8+" label="Projects" />
              <Stat value="9.48" label="CGPA" />
              <Stat value="1,000+" label="Problems Solved" />
              <Stat value="2" label="Internships" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function WhatIDo() {
  const items = [
    [<FaCode />, "Backend & Full-Stack Engineering", "Building scalable REST APIs, normalized PostgreSQL schemas, and responsive React/TypeScript web applications."],
    [<FaBrain />, "Applied AI/ML & Explainability", "Developing end-to-end ML pipelines using PyTorch LSTM, XGBoost, TreeSHAP, and grounded LLM workflows with Gemini API."],
    [<FaRocket />, "Cloud & Containerization", "Developing modular, containerized services using Docker, AWS fundamentals, Git/GitHub and automated Pytest verification."],
  ];

  return (
    <section className="container section-block">
      <h2 className="section-title">What I Do</h2>
      <div className="three-grid">
        {items.map(([icon, title, description], index) => (
          <article className="card-glass highlight-card" key={title} data-aos="fade-up" data-aos-delay={index * 80}>
            <div className="highlight-icon">{icon}</div>
            <h5>{title}</h5>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  const skillCategories = [
    ["Languages", ["Java", "Python", "C++", "SQL", "JavaScript", "TypeScript"]],
    ["Backend", ["Spring Boot", "Maven", "FastAPI", "REST APIs", "Spring Data JPA", "Hibernate", "JWT"]],
    ["Frontend", ["React.js", "Next.js", "Tailwind CSS", "Vite", "Axios"]],
    ["Databases", ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "SQLAlchemy", "Schema Design", "Query Optimization"]],
    ["AI/ML", ["PyTorch", "Scikit-learn", "XGBoost", "TreeSHAP", "Gemini API", "Pandas", "NumPy", "NLP", "Threat Detection"]],
    ["Cloud & Tools", ["Docker", "AWS", "Git/GitHub", "Pytest", "Postman", "Vercel"]],
  ];

  return (
    <section id="skills" className="container section-block">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skillCategories.map(([category, skills]) => (
          <article className="card-glass skill-card" key={category}>
            <h5>{category}</h5>
            <div className="skill-tags">
              {skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const timeline = [
    {
      role: "Software & AI Engineering Intern",
      company: "Edunet Foundation (Microsoft & SAP TechSaksham) | Remote",
      period: "Feb 2025 – Aug 2025",
      details: [
        "Built modular Python backend and data-processing pipelines.",
        "Documented assumptions, edge cases and system behavior across Agile sprints.",
        "Collaborated using Git/GitHub pull requests, code reviews and unit testing.",
      ],
    },
    {
      role: "Web Development Intern",
      company: "Cognifyz Technologies",
      period: "Jun 2024 – Aug 2024",
      details: [
        "Developed responsive React frontends.",
        "Integrated REST APIs.",
        "Refactored reusable component architecture.",
      ],
    },
  ];

  return (
    <section id="experience" className="container section-block">
      <h2 className="section-title">Experience</h2>
      <div className="timeline">
        {timeline.map((item, index) => (
          <article className="timeline-card card-glass" key={item.role} data-aos="fade-up" data-aos-delay={index * 80}>
            <div className="timeline-label">{item.period}</div>
            <h5>{item.role}</h5>
            <p className="timeline-company">{item.company}</p>
            <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Certificates() {
  const featured = [
    ["AWS Academy Graduate – Data Engineering (40 hrs)", "AWS Academy", "2026", `${PUBLIC_URL}/certificates/AWS_Data.pdf`],
    ["AWS Academy Graduate – Cloud Foundations (20 hrs)", "AWS Academy", "2026", `${PUBLIC_URL}/certificates/AWS_foundation.pdf`],
    ["SQL Advanced Certification", "HackerRank", "March 2026", `${PUBLIC_URL}/certificates/Hackerrank_SQL.pdf`],
    ["Salesforce Certified Platform Developer I", "Salesforce", "Mar 2026", `${PUBLIC_URL}/certificates/Salesforces_PDA1.pdf`],
    ["Programming in Java", "NPTEL · IIT Kanpur", "2025", `${PUBLIC_URL}/certificates/NPTEL_Programming_in_Java.pdf`],
    ["Salesforce Certified Agentforce Specialist", "Salesforce", "2025", `${PUBLIC_URL}/certificates/Salesforce_Agent.pdf`],
    ["Oracle Cloud Infrastructure Certified AI Foundations Associate", "Oracle", "2025", `${PUBLIC_URL}/certificates/p4.pdf`],
    ["Infosys Java Foundation Certification", "Infosys", "2025", `${PUBLIC_URL}/certificates/infosis_cert.pdf`],
    ["Wipro TalentNext Java Certification", "Wipro TalentNext", "2025", ""],
  ];
  const other = [
    "Microsoft & SAP AICTE TechSaksham – AI Internship (2025)",
    "ServiceNow Virtual Internship Certification (2025)",
    "IBM SkillsBuild – Introduction to Generative AI (2025)",
    "TCS iON Career Edge – Young Professional (2025)",
    "HP LIFE Data Science & Analytics",
    "IBM Python 101",
    "Deloitte Data Analytics Job Simulation",
    "Accenture Software Engineering Job Simulation",
    "Intel AI For All",
    "Simplilearn Django",
    "LinkedIn Algorithms",
  ];

  return (
    <section id="certificates" className="container section-block">
      <div className="section-heading-row">
        <h2 className="section-title">Featured Certifications</h2>
        <a className="outline-btn" href="#other-certifications">View All Certifications</a>
      </div>
      <div className="certificate-grid">
        {featured.map(([title, issuer, year, link]) => (
          <article className="card-glass certificate-card" key={title} data-aos="fade-up">
            <h5>{title}</h5>
            <p className="certificate-issuer">{issuer}</p>
            <p className="certificate-year">{year}</p>
            {link && <a className="outline-btn small-btn" href={link} target="_blank" rel="noreferrer">View Certificate</a>}
          </article>
        ))}
      </div>
      <div id="other-certifications" className="other-certifications">
        <h3 className="section-title">Other Certifications</h3>
        <div className="other-grid">
          {other.map((item) => (
            <div className="card-glass other-card" key={item}>{item}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "CivicFix AI",
      badge: "Live Production",
      description: "Full-stack civic governance and SLA monitoring platform enabling geotagged citizen issue reporting, automated severity detection, department routing, and SLA tracking dashboards (4h–7d) with normalized PostgreSQL schemas and automated Pytest verification.",
      tech: "React, TypeScript, Tailwind CSS, FastAPI, PostgreSQL, REST APIs, Pytest, Vercel",
      github: "https://github.com/sandeepreddy0485/CivicFix-AI",
      demo: "https://civic-fix-ai-dun.vercel.app/",
    },
    {
      title: "EdgeShield AI",
      badge: "Ongoing | Major Project | 24/25 Review Score",
      description: "Edge-based IoT intrusion detection project that inspects network traffic at a gateway node using ML classification and TreeSHAP explainability, paired with a grounded Gemini API workflow for human-approved mitigation.",
      tech: "Python, Docker, XGBoost, TreeSHAP, Gemini API, JSON Knowledge Base",
    },
    {
      title: "CropSense & AI Rainfall Prediction",
      badge: "Research Paper in Progress",
      description: "District and mandal-level crop recommendation and rainfall prediction work using validated soil nutrient, NPK, moisture, and weather datasets. PyTorch LSTM and Scikit-learn models are evaluated using RMSE, MAE, and R² for research and forecasting.",
      tech: "Python, PyTorch LSTM, Scikit-learn, Pandas, NumPy, REST APIs",
      github: "https://github.com/sandeepreddy0485/crop_prediction",
    },
    {
      title: "AI-Based Rainfall Prediction and Drought",
      badge: "Rainfall & Drought Project",
      description: "Full-stack rainfall forecasting and drought monitoring system using LSTM time-series forecasting with historical climate and rainfall data. Includes climate preprocessing, rainfall prediction, drought-risk analysis, data visualization, REST APIs, Docker support, and cloud deployment configuration.",
      tech: "Python, LSTM, Scikit-learn, XGBoost, Pandas, NumPy, JavaScript, REST APIs, Docker",
      github: "https://github.com/sandeepreddy0485/rainfall-ai-project",
    },
    {
      title: "Sri Raksha Hospital Management System",
      description: "Full-stack healthcare management website with structured content, secure JWT authentication, REST APIs, and responsive user-friendly navigation.",
      tech: "React, Vite, FastAPI, SQLAlchemy, Axios, PostgreSQL, JWT",
      github: "https://github.com/sandeepreddy0485/Sri_raksha_hospital",
      demo: "https://sri-raksha-hospital.vercel.app/",
    },
    {
      title: "AI Resume Screening & Ranking System",
      description: "Engineered an NLP-based ranking pipeline with TF-IDF and cosine similarity to automate candidate matching across 500+ profiles and improve recruiter efficiency.",
      tech: "Python, NLP, Scikit-learn, MongoDB, Flask",
      github: "https://github.com/sandeepreddy0485/ai-resume-screening-system",
    },
    {
      title: "LifeOS AI",
      description: "Modern AI-assisted productivity web app with a polished frontend and practical user flows showcasing contemporary web development practices.",
      tech: "Next.js, TypeScript, React, UI/UX",
      github: "https://github.com/sandeepreddy0485/LIfeOs_AI",
    },
    {
      title: "DevGuard – Distributed API Security Gateway",
      badge: "In Development",
      description: "Distributed API security gateway combining Redis-backed rate limiting, a circuit breaker, Isolation Forest anomaly detection, and a real-time monitoring dashboard.",
      tech: "Redis, Python, Machine Learning, Docker, Prometheus",
    },
  ];
  const otherProjects = [
    ["Smart Expense Tracker", "https://github.com/sandeepreddy0485/smart-expense-tracker"],
    ["Movie Recommendation System", "https://github.com/sandeepreddy0485/Movie_Recommendation"],
    ["GitHub Profile Viewer", "https://github.com/sandeepreddy0485/GitHub-Profile-Viewer"],
    ["Focus Timer", "https://github.com/sandeepreddy0485/focus-timer"],
    ["NVRMND Studio", "https://github.com/sandeepreddy0485/nvrmnd-studio"],
  ];

  return (
    <section id="projects" className="container section-block">
      <h2 className="section-title">Featured Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="card-glass project-card" key={project.title} data-aos="zoom-in">
            <div className="project-heading">
              <h5>{project.title}</h5>
              {project.badge && <span className="project-badge">{project.badge}</span>}
            </div>
            <p className="project-desc">{project.description}</p>
            <div className="project-tech">{project.tech}</div>
            {(project.github || project.demo) && (
              <div className="project-actions">
                {project.github && <a href={project.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>}
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo</a>}
              </div>
            )}
          </article>
        ))}
      </div>
      <div className="other-projects">
        <h3 className="section-title">Other Projects</h3>
        <div className="other-grid">
          {otherProjects.map(([title, github]) => (
            <a className="card-glass other-card other-project-link" href={github} target="_blank" rel="noreferrer" key={title}>
              {title}<FaGithub />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  const achievements = [
    "Flipkart GRiD 8.0 National Semi-Finalist (2026) — Optimized a high-throughput backend service under strict latency and reliability benchmarks.",
    "1,000+ Algorithmic Problems Solved — LeetCode (500+), CodeChef and Codeforces.",
    "Project Team Lead — Led a 3-member CSE team across mini and major projects, scoring 24/25 in the December 2026 review.",
    "HackerRank SQL (Advanced) Certified (March 2026).",
    "AWS Academy Graduate (2026).",
    "Event Organizer – Ortus 2026 — Coordinated logistics for 1,000+ attendees at Vardhaman College of Engineering.",
  ];

  return (
    <section id="achievements" className="container section-block">
      <h2 className="section-title">Achievements</h2>
      <div className="achievements-grid">
        {achievements.map((item, index) => (
          <div className="card-glass achievement-card" key={item} data-aos="fade-up" data-aos-delay={index * 80}>
            • {item}
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="container section-block">
      <h2 className="section-title">Contact</h2>
      <div className="contact-grid">
        <div className="card-glass contact-info" data-aos="fade-right">
          <h5>Let's collaborate</h5>
          <p>
            I build scalable backend systems, full-stack web applications, and applied AI/ML products.
            I'm open to software engineering, data engineering, and AI/ML internships or full-time roles
            (2027 cohort). Send a message and let's talk!
          </p>
          <div className="contact-links">
            <a href={`mailto:${EMAIL}`}><FaEnvelope /> {EMAIL}</a>
            <a href="tel:+916302550485">📞 +91 6302550485</a>
            <a href="https://www.linkedin.com/in/sandeep-reddy-yaramala-96235831a/" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
            <a href="https://github.com/sandeepreddy0485" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
            <a href="https://sandeepreddy0485.github.io/personal-portfolio/" target="_blank" rel="noreferrer">🌐 Portfolio</a>
          </div>
        </div>
        <form className="card-glass contact-form" onSubmit={handleSubmit} data-aos="fade-left">
          <label htmlFor="contactName">Name</label>
          <input id="contactName" name="name" type="text" placeholder="Your name" required />
          <label htmlFor="contactEmail">Email</label>
          <input id="contactEmail" name="email" type="email" placeholder="you@example.com" required />
          <label htmlFor="contactMessage">Message</label>
          <textarea id="contactMessage" name="message" rows="5" placeholder="Tell me about your project" required />
          <button type="submit" className="send-btn">Send Message</button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <div>Copyright © 2026 Sandeep Reddy Yaramala. All Rights Reserved</div>
        <div>{EMAIL} | +91 6302550485</div>
        <div className="footer-social">
          <a href="https://www.linkedin.com/in/sandeep-reddy-yaramala-96235831a/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="https://github.com/sandeepreddy0485" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href={`mailto:${EMAIL}`} aria-label="Email"><FaEnvelope /></a>
        </div>
      </div>
    </footer>
  );
}
