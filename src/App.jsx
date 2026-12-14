
import { useState } from "react";
import "./App.css";

import {
  FiMenu, FiX, FiGithub, FiLinkedin, FiMail,
  FiMapPin, FiArrowUpRight, FiDownload, FiCode,
  FiDatabase, FiMonitor, FiBriefcase, FiBookOpen,
  FiSend, FiExternalLink, FiArrowDown
} from "react-icons/fi";

const skills = [
  { name: "Python", level: "Programming", icon: <FiCode />, color: "purple" },
  { name: "HTML", level: "Frontend", icon: <FiMonitor />, color: "cyan" },
  { name: "CSS", level: "Frontend", icon: <FiMonitor />, color: "pink" },
  { name: "JavaScript", level: "Frontend", icon: <FiCode />, color: "blue" },
  { name: "SQL", level: "Database", icon: <FiDatabase />, color: "green" },
  { name: "React", level: "Currently Learning", icon: <FiCode />, color: "purple" },
];

const projects = [
  {
    number: "01",
    title: "Banking Management System",
    description:
      "A Python-based application for managing bank accounts, deposits, withdrawals and account details.",
    technologies: ["Python", "SQL"],
    github: "https://github.com/jnaneswariDallii",
    color: "purple",
  },
  {
    number: "02",
    title: "Personal Portfolio Website",
    description:
      "A responsive portfolio website showcasing my profile, technical skills, education and projects.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    github: "https://github.com/jnaneswariDallii",
    color: "cyan",
  },
  {
    number: "03",
    title: "Product Listing Website",
    description:
      "A product listing interface featuring product cards, search functionality and pagination.",
    technologies: ["React", "JavaScript", "CSS"],
    github: "https://github.com/jnaneswariDallii",
    color: "pink",
  },
];

const education = [
  {
    degree: "B.Sc. Computer Science",
    college: "Triveni Degree College",
    year: "2021 – 2024",
    score: "8.3 GPA",
  },
  {
    degree: "Intermediate – MPC",
    college: "Class XII",
    year: "2019 – 2021",
    score: "94.9%",
  },
  {
    degree: "SSC",
    college: "Class X",
    year: "2018 – 2019",
    score: "9.8 GPA",
  },
];

const navigation = [
  "Home", "About", "Skills", "Projects", "Education", "Contact"
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <header className="navbar">
        <div className="nav-container">

          <a href="#home" className="logo">
            <span className="logo-bracket">&lt;</span>
            <span className="logo-one">Jna</span>
            <span className="logo-two">nes</span>
            <span className="logo-three">wari</span>
            <span className="logo-bracket">/&gt;</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

          <nav className={menuOpen ? "nav-links active" : "nav-links"}>
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="nav-resume"
            >
              Resume <FiDownload />
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero section" id="home">

        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>

        <div className="hero-container">

          <div className="hero-content">

            <div className="hero-badge">
              <span className="live-dot"></span>
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <p className="hero-intro">
              <span className="intro-line"></span>
              HELLO, I'M
            </p>

            <h1 className="hero-name">
              Jnaneswari
              <br />
              <span>Dalli.</span>
            </h1>

            <h2 className="hero-role">
              Aspiring <span>Python Full Stack</span>
              <br />
              Developer
            </h2>

            <p className="hero-description">
              B.Sc. Computer Science graduate aspiring to build a career
              as a Python Full Stack Developer. Passionate about learning
              technologies and creating useful web applications.
            </p>

            <div className="hero-location">
              <FiMapPin />
              India
              <span className="location-divider"></span>
              <span className="availability-dot"></span>
              Open to entry-level roles
            </div>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work <FiArrowUpRight />
              </a>

              <a href="/resume.pdf" download className="secondary-btn">
                Download CV <FiDownload />
              </a>
            </div>

            <div className="social-links">

              <a
                href="https://github.com/jnaneswariDallii"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>

              <a
                href="mailto:dallijnaneswari@gmail.com"
                aria-label="Email"
              >
                <FiMail />
              </a>

            </div>

          </div>

          {/* SIMPLE ROUND PROFILE IMAGE */}
          <div className="hero-image-area">
            <div className="image-frame">
              <img
                src="public/image.jpg.jpeg"
                alt="Jnaneswari Dalli"
              />
            </div>
          </div>

        </div>

        <a href="#about" className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <FiArrowDown />
        </a>

      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-label">01 / ABOUT ME</span>
            <h2>
              A little about <span>me.</span>
            </h2>
            <p>Get to know my journey and passion for technology.</p>
          </div>

          <div className="about-grid">

            <div className="about-text">
              <span className="small-tag">MY JOURNEY</span>

              <h3>
                Building my journey in
                <span> technology.</span>
              </h3>

              <p>
                I am a B.Sc. Computer Science graduate with an interest
                in software development and web technologies. I am
                currently pursuing Python Full Stack Development to
                improve my programming and application development skills.
              </p>

              <p>
                I enjoy learning new technologies, solving problems
                and developing practical projects. I am looking forward
                to starting my career in the IT industry and contributing
                to a professional team.
              </p>

              <a href="#contact" className="text-link">
                Let's connect <FiArrowUpRight />
              </a>
            </div>

            <div className="about-stats">

              <div className="stat-card">
                <span className="stat-number gradient-purple">2024</span>
                <span className="stat-label">Graduation Year</span>
              </div>

              <div className="stat-card">
                <span className="stat-number gradient-cyan">06+</span>
                <span className="stat-label">Technical Skills</span>
              </div>

              <div className="stat-card">
                <span className="stat-number gradient-pink">03</span>
                <span className="stat-label">Projects</span>
              </div>

              <div className="stat-card">
                <span className="stat-number gradient-green">100%</span>
                <span className="stat-label">Learning Mindset</span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-label">02 / MY SKILLS</span>
            <h2>
              Technologies I <span>work with.</span>
            </h2>
            <p>My technical skills and technologies I am learning.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div
                className={`skill-card ${skill.color}`}
                key={skill.name}
              >
                <span className="skill-number">
                  0{index + 1}
                </span>

                <div className="skill-icon">
                  {skill.icon}
                </div>

                <h3>{skill.name}</h3>
                <p>{skill.level}</p>

                <div className="skill-bottom-line"></div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-label">03 / MY PROJECTS</span>
            <h2>
              Things I've <span>created.</span>
            </h2>
            <p>A few projects that demonstrate my learning and skills.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project-card ${project.color}`}
                key={project.number}
              >

                <div className="project-top">
                  <span className="project-number">
                    {project.number}
                  </span>
                  <FiArrowUpRight className="project-arrow" />
                </div>

                <div className="project-decoration">
                  <FiCode />
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View Project <FiExternalLink />
                </a>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* EDUCATION AND EXPERIENCE */}
      <section className="section education-section" id="education">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-label">04 / MY JOURNEY</span>
            <h2>
              Education & <span>experience.</span>
            </h2>
            <p>My academic background and professional learning journey.</p>
          </div>

          <div className="journey-grid">

            <div className="journey-column">
              <h3 className="journey-title">
                <FiBookOpen /> Education
              </h3>

              <div className="timeline">
                {education.map((item) => (
                  <div className="timeline-item" key={item.degree}>
                    <span className="timeline-dot"></span>
                    <span className="timeline-year">{item.year}</span>
                    <h4>{item.degree}</h4>
                    <p>{item.college}</p>
                    <span className="score">{item.score}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="journey-column">
              <h3 className="journey-title">
                <FiBriefcase /> Experience
              </h3>

              <div className="timeline">

                <div className="timeline-item">
                  <span className="timeline-dot"></span>
                  <span className="timeline-year">January 2026</span>
                  <h4>Python Intern</h4>
                  <p>BrainOvision Solutions</p>

                  <p className="experience-description">
                    Internship experience focused on Python fundamentals,
                    programming practice and basic problem-solving tasks.
                  </p>

                  <span className="score">Internship</span>
                </div>

                <div className="timeline-item">
                  <span className="timeline-dot"></span>
                  <span className="timeline-year">Currently Pursuing</span>
                  <h4>Python Full Stack Development</h4>
                  <p>Professional Learning</p>

                  <p className="experience-description">
                    Learning Python, frontend development, databases
                    and full-stack application development.
                  </p>

                  <span className="score">Training</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="contact-glow"></div>

        <div className="section-container">
          <div className="contact-content">

            <span className="section-label">05 / GET IN TOUCH</span>

            <h2>
              Let's create
              <br />
              something <span>together.</span>
            </h2>

            <p>
              I am looking for entry-level opportunities in the IT industry.
              Feel free to contact me for job opportunities or professional
              connections.
            </p>

            <a
              href="mailto:dallijnaneswari@gmail.com"
              className="primary-btn contact-btn"
            >
              <FiSend /> Send Me an Email
            </a>

            <div className="contact-details">
              <div>
                <FiMail />
                <span>dallijnaneswari@gmail.com</span>
              </div>

              <div>
                <FiMapPin />
                <span>India</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">

          <a href="#home" className="logo">
            <span className="logo-bracket">&lt;</span>
            <span className="logo-one">J</span>
            <span className="logo-bracket">/&gt;</span>
          </a>

          <p>
            Designed & Built by <span>Jnaneswari Dalli</span>
          </p>

          <div className="footer-socials">

            <a
              href="https://github.com/jnaneswariDallii"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>

          </div>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Jnaneswari Dalli.
          All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
