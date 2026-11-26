
function Skills({ skills, certifications }) {
  return (
    <section className="section-shell skills-section" id="skills">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Mes connaissances techniques</p>
          <h2>Mes compétences</h2>
        </div>
      </div>

      <div className="skills-categories">
        {skills.map((group) => (
          <div className="skill-category" key={group.category}>
            <div className="skill-category-header">
              <span className="category-icon">{group.icon}</span>
              <h3>{group.category}</h3>
            </div>

            <div className="technology-list">
              {group.technologies.map((tech) => (
                <span className="technology-tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="certifications-section">
        <h2>🏆 Certifications</h2>

        <div className="certifications-list">
          {certifications.map((certification) => (
            <div
              className="certification-card"
              key={certification.name}
            >
              <span>✓</span>
              <div>
                <h3>{certification.name}</h3>
                <a
                  href={certification.file}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Voir le certificat ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
