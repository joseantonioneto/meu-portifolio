import { FiArrowUp } from "react-icons/fi"
import { email, github, linkedin } from "../portfolio"

export function Footer() {
  return (
    <footer className="shell">
      <span>© {new Date().getFullYear()} Antônio Neto</span>
      <div className="links">
        <a href={"mailto:" + email}>E-mail</a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
      <a href="#inicio" aria-label="Voltar ao início"><FiArrowUp aria-hidden /></a>
    </footer>
  )
}
