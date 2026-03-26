import React from 'react';
import './App.css';

function Navbar() {
  return (
    <nav>
      <div className="container nav-container">
        <div className="logo">[ NAMIT SOOD ]</div>
        <div className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#work">WORK</a>
          <a href="#skills">SKILLS</a>
          <a href="#contact" className="brutal-btn cyan" style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}>HIRE ME</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="container hero">
      <div className="hero-text">
        <h1 className="hero-title">I Design & Build Digital Experiences That Punch You In The Face.</h1>
        <p className="hero-subtitle">(In a good way, of course).</p>
        <div className="hero-actions">
          <a href="#work" className="brutal-btn">SEE THE WORK</a>
          <a href="#contact" className="brutal-btn white">GRAB RESUME</a>
        </div>
      </div>
      <div className="hero-graphic">
        <div className="avatar-container">
          {/* Default Bitmoji Placeholder SVG */}
          <svg viewBox="0 0 200 200" width="160" height="160" style={{ transform: 'translateY(10px)' }}>
            <circle cx="100" cy="100" r="90" fill="#FFF" stroke="#000" strokeWidth="8" />
            <path d="M 60 80 Q 80 60 100 80 Q 120 60 140 80" fill="none" stroke="#000" strokeWidth="8" />
            <circle cx="70" cy="110" r="10" fill="#000" />
            <circle cx="130" cy="110" r="10" fill="#000" />
            <path d="M 80 140 Q 100 160 120 140" fill="none" stroke="#000" strokeWidth="8" />
          </svg>
        </div>
        <div className="social-icons-hero">
          <a href="#" className="icon-brutal i-1">GH</a>
          <a href="#" className="icon-brutal i-2">IN</a>
          <a href="#" className="icon-brutal i-3">X</a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about-section container">
      <div className="about-box">
        <div className="about-content">
          <h2>THE VIBE CHECK</h2>
          <p>
            I'm a Frontend Developer who breaks the rules of conventional design. I specialize in modern frameworks, CSS wizardry, and building visually aggressive yet highly accessible interfaces. If you want boring, you're on the wrong website.
          </p>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "E-Commerce Disruptor",
      desc: "A conceptual storefront for streetwear that throws out the minimal playbook. Fast, loud, and fully responsive.",
      tags: ["NEXT.JS", "TAILWIND", "STRIPE"],
      link: "#"
    },
    {
      title: "Crypto Tracker Pro",
      desc: "Real-time dashboard for volatile markets. High contrast data visualization for the modern retail trader.",
      tags: ["REACT", "D3.JS", "WEBSOCKETS"],
      link: "#"
    },
    {
      title: "AI Prompt Generator",
      desc: "A tool for crafting perfect AI prompts, wrapped in a brutalist UI that looks like a 90s hacking terminal.",
      tags: ["VUE", "OPENAI API", "NODE.JS"],
      link: "#"
    },
    {
      title: "The Minimalist Nightmare",
      desc: "My anti-portfolio. A collection of experimental frontend interactions that prioritize chaos over order.",
      tags: ["VANILLA JS", "WEBGL", "CSS ART"],
      link: "#"
    }
  ];

  return (
    <section id="work" className="projects-section">
      <div className="marquee-container">
        <div className="marquee-content">
          THE WORK - THE WORK - THE WORK - THE WORK - THE WORK - THE WORK - THE WORK - THE WORK -
        </div>
      </div>
      <div className="container projects-grid">
        {projects.map((proj, idx) => (
          <div key={idx} className="brutal-card project-card">
            <h3 className="project-title">{proj.title}</h3>
            <p className="project-desc">{proj.desc}</p>
            <div className="tech-tags">
              {proj.tags.map((tag, tIdx) => (
                <span key={tIdx} className="tag">{tag}</span>
              ))}
            </div>
            <a href={proj.link} className="brutal-btn cyan project-action" style={{ alignSelf: 'flex-start' }}>VIEW LIVE &rarr;</a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills-section container">
      <div className="skills-bento">
        <div className="bento-item bento-front">
          <h3 className="bento-title">FRONTEND FIREPOWER</h3>
          <ul className="bento-list">
            <li>REACT / NEXT.JS</li>
            <li>VUE / NUXT</li>
            <li>SVELTEKIT</li>
            <li>TAILWIND / PLAIN CSS</li>
          </ul>
        </div>
        <div className="bento-item bento-tech">
          <div style={{ position: 'absolute', width: '200%', left: 0 }}>
            <h3 style={{ fontSize: '3rem', whiteSpace: 'nowrap' }}>HTML &bull; CSS &bull; JS &bull; TYPESCRIPT &bull; NODE &bull; HTML &bull; CSS &bull; JS &bull; TYPESCRIPT &bull; NODE &bull;</h3>
          </div>
        </div>
        <div className="bento-item bento-design">
          <h3 className="bento-title">DESIGN CHOPS</h3>
          <ul className="bento-list">
            <li>FIGMA</li>
            <li>ADOBE CC</li>
            <li>UI/UX DESIGN</li>
          </ul>
        </div>
        <div className="bento-item bento-vibes">
          <h3 className="bento-title" style={{ fontSize: '3rem', marginBottom: 0 }}>VIBES</h3>
          <p style={{ fontWeight: 800, fontSize: '1.5rem', background: '#FFF', padding: '0.5rem', border: '4px solid #000' }}>IMMACULATE</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="contact-footer">
      <div className="contact-container container">
        <h2 className="contact-title">LET'S BUILD SOMETHING LOUD!</h2>
        <form className="brutal-form" onSubmit={e => e.preventDefault()}>
          <input type="text" className="brutal-input" placeholder="[ YOUR NAME ]" />
          <input type="email" className="brutal-input" placeholder="[ YOUR EMAIL ]" />
          <textarea className="brutal-textarea" placeholder="[ TELL ME ABOUT YOUR PROJECT ]"></textarea>
          <button type="submit" className="brutal-btn submit-btn">SEND TRANSMISSION</button>
        </form>
        <div className="footer-bottom">
          &copy; 2026. DESIGNED WITH HOSTILITY.
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;
