
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

import {
  profile,
  projects,
  skills,
  certifications
} from './data/data'

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero {...profile} />

        <About
          title="À propos de moi"
          description="Je suis étudiante en deuxième année du cycle ingénieur en génie informatique à l'ENICarthage. Je m'intéresse au développement web, à la programmation, aux bases de données et à l'intelligence artificielle. À travers mes projets académiques et personnels, je souhaite développer mes compétences techniques et acquérir de nouvelles expériences."
        />

        <Skills
          skills={skills}
          certifications={certifications}
        />

        <Projects projects={projects} />

        <Contact />
      </main>

      <Footer name={profile.name} />
    </div>
  )
}

export default App
