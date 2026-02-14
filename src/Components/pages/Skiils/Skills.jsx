import "./Skiils.css";

function Skills() {
  const skills = [
    {
      category: "Backend",
      items: [
        { name: "Node.js", level: 90 },
        { name: "Express", level: 85 },
        { name: "JWT", level: 80 },
        { name: "REST API", level: 88 },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React", level: 80 },
        { name: "HTML", level: 95 },
        { name: "CSS", level: 85 },
      ],
    },
    {
      category: "Database",
      items: [
        { name: "MySQL", level: 85 },
        { name: "PostgreSQL", level: 75 },
        { name: "MongoDB", level: 70 },
      ],
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-header">
        <h2>🧠 Technical Skills</h2>
        <p>Technologies I use to build scalable and reliable systems.</p>
      </div>

      <div className="skills-grid">
        {skills.map((group, index) => (
          <div key={index} className="skill-category">
            <h3>{group.category}</h3>

            {group.items.map((skill, i) => (
              <div key={i} className="skill-item">
                <div className="skill-info">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>

                <div className="progress">
                  <div
                    className="progress-bar"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
