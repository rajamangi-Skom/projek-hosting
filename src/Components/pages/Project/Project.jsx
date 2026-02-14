import "./Project.css";

function Projects({ search }) {
  const projects = [
    {
      title: "Aplikasi Cuti",
      desc: "Leave management system with approval flow, role control and reporting.",
      tech: ["Express", "MySQL", "JWT"],
      status: "Production",
      github: "#",
      demo: "#",
    },
    {
      title: "Hosting App",
      desc: "Mobile hosting dashboard UI with package management & billing.",
      tech: ["React", "Tailwind"],
      status: "UI Concept",
      github: "#",
      demo: "#",
    },
    {
      title: "Auth System",
      desc: "Secure authentication with RBAC, refresh token & middleware.",
      tech: ["Node", "JWT", "PostgreSQL"],
      status: "Open Source",
      github: "#",
      demo: "#",
    },
  ];

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section id="projects" className="projects">
      <div className="projects-header">
        <h2>🚀 Featured Projects</h2>
        <p>
          Some systems I built focusing on scalability & clean architecture.
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <h3>Project not found 😢</h3>
          <p>Try another keyword.</p>
        </div>
      ) : (
        <div className="project-grid">
          {filtered.map((item, index) => (
            <div key={index} className="project-card">
             
              <div className="project-top">
                <span
                  className={`status ${item.status.toLowerCase().replace(" ", "-")}`}
                >
                  {item.status}
                </span>
              </div>

              
              <div className="project-body">
                <h3>{item.title}</h3>
                <p className="desc">{item.desc}</p>

                <div className="tech">
                  {item.tech.map((t, i) => (
                    <span key={i}>{t}</span>
                  ))}
                </div>
              </div>

              
              <div className="project-footer">
                <a href={item.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={item.demo} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Projects;
