import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay" />

      <div className="hero-container">
        
        <div className="hero-left">
          <p className="intro">👋 Hello, I'm</p>

          <h1 className="name">
            Raja <span>Mangi</span>
          </h1>

          <h2 className="role">
            Backend Engineer • API Specialist • System Designer
          </h2>

          <p className="desc">
            I build scalable REST APIs, authentication systems, and robust
            backend architectures. Passionate about performance, clean code,
            and security.
          </p>

          <div className="hero-btns">
            <a href="#projects" className="btn primary">
              🚀 Explore Projects
            </a>

            <a href="#contact" className="btn secondary">
              💼 Hire Me
            </a>
          </div>

        
          <div className="tech-stack">
            <span>Node.js</span>
            <span>Express</span>
            <span>PostgreSQL</span>
            <span>MongoDB</span>
            <span>Docker</span>
            <span>JWT</span>
          </div>
        </div>

        
        <div className="hero-right">
          <div className="code-window">
            <div className="code-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>

            <pre>
{`const engineer = {
  name: "Raja Mangi",
  role: "Backend Engineer",
  skills: ["Node.js", "Express", "SQL"],
  passionate: true,
};

hire(engineer);`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
