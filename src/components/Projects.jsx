
import { useState } from 'react'
import ProjectCard from './ProjectCard'

function Projects({ projects }) {
  const [filter, setFilter] = useState('Tous')
const categories = [
  'Tous',
  'React',
  'Java',
  'SQL',
  'AI',
  'Full Stack',
  'Data'
]
  const filteredProjects = projects.filter((project) => {
    if (filter === 'Tous') return true

    if (filter === 'Data') {
      return project.tags.includes('Data Analysis')
    }

    return project.tags.includes(filter)
  })

  return (
    <section className="section-shell projects-section" id="projects">
      <div className="section-heading projects-heading">
        <div>
          <p className="eyebrow">Une sélection de réalisations</p>
          <h2>Mes projets</h2>
        </div>

        <p>
          Découvrez mes projets académiques et personnels.
        </p>
      </div>

      <div className="project-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={
              filter === category
                ? 'filter-btn active'
                : 'filter-btn'
            }
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <p>Aucun projet dans cette catégorie.</p>
      )}
    </section>
  )
}

export default Projects
