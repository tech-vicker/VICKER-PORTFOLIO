import './App.css'

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <div className="nav-brand">Portfolio</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Hi, I'm <span className="highlight">Steve Vicker</span></h1>
          <h2>Full Stack Developer</h2>
          <p>Building modern web applications with React and cutting-edge technologies</p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>I am a passionate developer with expertise in building responsive and user-friendly web applications. With a strong foundation in modern JavaScript frameworks and a keen eye for design, I create solutions that are both functional and visually appealing.</p>
              <p>My journey in web development started with a curiosity about how websites work, and has evolved into a career dedicated to continuous learning and creating impactful digital experiences.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="container">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Frontend</h3>
              <ul>
                <li>React</li>
                <li>JavaScript (ES6+)</li>
                <li>HTML5 & CSS3</li>
                <li>Vite</li>
              </ul>
            </div>
            <div className="skill-card">
              <h3>Backend</h3>
              <ul>
                <li>Node.js</li>
                <li>Express</li>
                <li>REST APIs</li>
              </ul>
            </div>
            <div className="skill-card">
              <h3>Tools</h3>
              <ul>
                <li>Git & GitHub</li>
                <li>VS Code</li>
                <li>npm/yarn</li>
              </ul>
            </div>
            <div className="skill-card">
              <h3>Other</h3>
              <ul>
                <li>Responsive Design</li>
                <li>localStorage</li>
                <li>API Integration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <h3>Expense Manager</h3>
              <p>A mobile-first React expense management app with local storage persistence, category filtering, and responsive design.</p>
              <div className="project-tags">
                <span>React</span>
                <span>Vite</span>
                <span>localStorage</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/tech-vicker/expense-manager" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
            <div className="project-card">
              <h3>My-Farm</h3>
              <p>A smart record keeping system for farmers to manage agricultural data, track crops, livestock, and farm operations efficiently.</p>
              <div className="project-tags">
                <span>React</span>
                <span>Database</span>
                <span>Management</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/tech-vicker/my-farm" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
            <div className="project-card">
              <h3>Portfolio Website</h3>
              <p>A modern, responsive portfolio website showcasing projects and skills with clean design and smooth navigation.</p>
              <div className="project-tags">
                <span>React</span>
                <span>Vite</span>
                <span>CSS</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/tech-vicker/portfolio" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <p>I'm currently open to new opportunities and collaborations. Feel free to reach out!</p>
            <div className="contact-links">
              <a href="https://github.com/tech-vicker" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span>GitHub</span>
              </a>
              <a href="mailto:vickersteve17@gmail.com" className="contact-link">
                <span>Email</span>
              </a>
              <a href="https://instagram.com/tox_vick14" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2026 Steve Vicker. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
