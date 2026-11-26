import { useState, useEffect } from 'react'

function Hero({ name, job, description }) {
  const [displayedJob, setDisplayedJob] = useState('')

  const base = import.meta.env.BASE_URL

  useEffect(() => {
    let index = 0

    setDisplayedJob('')

    const interval = setInterval(() => {
      index += 1
      setDisplayedJob(job.slice(0, index))

      if (index >= job.length) {
        clearInterval(interval)
      }
    }, 100)

    return () => clearInterval(interval)
  }, [job])

  return (
    <section className="hero section-shell" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Bonjour, je suis</p>

        <h1>{name}</h1>

        <h2>
          {displayedJob}
          <span className="typing-cursor">|</span>
        </h2>

        <p className="hero-description">{description}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Voir mes projets
          </a>

          <a className="button button-secondary" href="#contact">
            Me contacter
          </a>

          <a
            className="button button-secondary"
            href={`${base}cv/CV-Asma-Gzara.pdf`}
            download
          >
            Télécharger mon CV ↓
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-orbit" />
        <img
          src={`${base}images/profile.jpg`}
          alt={`Photo de ${name}`}
        />
      </div>
    </section>
  )
}

export default Hero