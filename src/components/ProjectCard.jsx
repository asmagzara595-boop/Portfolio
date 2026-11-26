
function ProjectCard({ title, description, image, icon, link, tags }) {
  return (
    <article className="project-card">

      <div className="project-image">
        {image ? (
          <img src={image} alt={`Aperçu du projet ${title}`} />
        ) : (
          <div className="project-placeholder">
            {icon === 'database' ? (
              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.5">
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M3 5v14c0 4 18 4 18 0V5" />
                <path d="M3 12c0 4 18 4 18 0" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.5">
                <path d="M3 3v18h18" />
                <path d="M7 17v-5M12 17V8M17 17V4" />
              </svg>
            )}
          </div>
        )}
      </div>

      <div className="project-body">
        <div className="project-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <h3>{title}</h3>
        <p>{description}</p>

        <a className="project-link" href={link}>
          Voir le projet <span aria-hidden="true">↗</span>
        </a>
      </div>

    </article>
  )
}

export default ProjectCard
