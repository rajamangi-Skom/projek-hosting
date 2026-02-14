import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
       
        <div className="about-image">
          <img src="https://via.placeholder.com/350" alt="Profile" />
        </div>

     
        <div className="about-content">
          <h2>About Me</h2>

          <p className="about-desc">
            Saya adalah backend developer yang fokus membangun REST API,
            authentication menggunakan JWT, serta pengelolaan database yang
            efisien dan scalable. Terbiasa bekerja dengan arsitektur modular,
            clean code, dan performa tinggi.
          </p>

          <p className="about-desc">
            Saya senang mengubah kebutuhan bisnis menjadi solusi teknis yang
            stabil, aman, dan mudah dikembangkan.
          </p>

      
          <div className="about-highlights">
            <div className="card">
              <h4>Experience</h4>
              <p>2+ Tahun belajar & membangun project</p>
            </div>

            <div className="card">
              <h4>Specialist</h4>
              <p>Node.js, Express, Database, API</p>
            </div>

            <div className="card">
              <h4>Focus</h4>
              <p>Security, Performance, Scalability</p>
            </div>
          </div>

          <div className="about-stats">
            <div>
              <h3>20+</h3>
              <span>Projects</span>
            </div>
            <div>
              <h3>15+</h3>
              <span>API Built</span>
            </div>
            <div>
              <h3>100%</h3>
              <span>Learning Spirit</span>
            </div>
          </div>

         
          <div className="about-actions">
            <a href="#contact" className="btn-primary">
              Hire Me
            </a>
            <a href="#" className="btn-outline">
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
