const currentYear = new Date().getFullYear()

function Footer({ name }) {
  return (
    <footer className="site-footer">
      <p>© {currentYear} {name}. Tous droits réservés.</p>
      <a href="#top">Retour en haut ↑</a>
    </footer>
  )
}

export default Footer
