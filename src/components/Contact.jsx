import { useState } from 'react'

function Contact() {
  const [copied, setCopied] = useState(false)

  const email = 'asmagzara595@gmail.com'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      alert("Impossible de copier l'adresse e-mail.")
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="section-shell contact-inner">
        <div className="contact-content">

          <p className="eyebrow">Restons en contact</p>

          <h2>Construisons quelque chose ensemble.</h2>

          <p>
            Ouverte aux opportunités de stage, aux projets
            collaboratifs et aux nouvelles expériences
            professionnelles.
          </p>

          <div className="contact-email">
            <span>{email}</span>

            <button className="copy-btn" onClick={copyEmail}>
              {copied ? 'Copié ✓' : 'Copier'}
            </button>
          </div>

          <div className="contact-links">

            <a href={`mailto:${email}`}>
              E-mail ↗
            </a>

            <a
              href="https://www.linkedin.com/in/gzara-asma-b80339390/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/asmagzara595-boop"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact