function About({ title, description }) {
  return (
    <section className="section-shell about-section" id="about">
      <div className="section-heading">
        <p className="eyebrow">Qui suis-je ?</p>
        <h2>{title}</h2>
      </div>
      <div className="about-content">
        <p>{description}</p>
        <div className="about-facts">
          <div><strong>3+</strong><span>années d'apprentissage</span></div>
          <div><strong>10+</strong><span>projets réalisés</span></div>
          <div><strong>100%</strong><span>curiosité</span></div>
        </div>
      </div>
    </section>
  )
}

export default About
