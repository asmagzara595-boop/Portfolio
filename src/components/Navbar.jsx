function Navbar() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Retour en haut de la page">
        ASMA<span>.</span>
      </a>
      <nav aria-label="Navigation principale">
        <a href="#about">À propos</a>
        <a href="#skills">Compétences</a>
        <a href="#projects">Projets</a>
        <a className="nav-contact" href="#contact">Me contacter</a>
      </nav>
    </header>
  )
}

export default Navbar
