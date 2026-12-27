import { FiArrowUpRight, FiPlus } from "react-icons/fi"
import { SiLinkedin } from "react-icons/si"
import { awards, credentials } from "../portfolio"

function Trophy() {
  return (
    <svg className="trophy" viewBox="0 0 72 60" fill="currentColor" aria-hidden>
      {[1, -1].map(side => (
        <g key={side} transform={side === 1 ? undefined : "translate(72 0) scale(-1 1)"}>
          <path d="M35 55Q-2 43 15 12" stroke="currentColor" fill="none" />
          <path d="M13 15Q12 7 22 3Q21 11 13 15ZM10 23Q4 18 9 9Q13 16 10 23ZM9 31Q2 28 2 18Q10 23 9 31ZM11 39Q3 38 0 29Q8 31 11 39ZM16 46Q7 47 3 40Q10 39 16 46ZM24 52Q17 56 9 50Q18 47 24 52ZM33 55Q27 62 18 57Q26 53 33 55ZM11 24Q11 17 20 14Q17 22 11 24ZM11 32Q9 25 18 22Q16 29 11 32ZM13 39Q10 33 18 30Q17 37 13 39ZM18 46Q13 41 20 37Q21 43 18 46ZM25 51Q18 48 24 42Q28 47 25 51ZM33 54Q26 52 30 46Q34 50 33 54Z" />
        </g>
      ))}
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M28 17H44V25C44 38 28 38 28 25ZM28 20H23C23 26 25 29 29 29M44 20H49C49 26 47 29 43 29M36 35V41M30 42H42" />
      </g>
    </svg>
  )
}

export function Premios() {
  return (
    <aside className="prizes" aria-label="Projetos premiados da MDR Advocacia dos quais participei">
      <div className="shell">
        {awards.map(({ id, name, medal, year }) => (
          <a key={id} href={"#" + id} className={medal === "Ouro" ? "gold" : "bronze"}>
            <Trophy />
            <div>
              <strong>{name}</strong>
              <span>{medal === "Ouro" ? "1º lugar" : medal}<span className="separator"> · </span> <span>Fenalaw {year}</span></span>
            </div>
          </a>
        ))}
      </div>
    </aside>
  )
}

const highlights = [
  ["Melhores do Ano 2026 · MDR Advocacia", "https://lnkd.in/p/eRtrwf9q"],
  ["Certificado LAQI 2026", "https://lnkd.in/p/eS3bF96T"],
]

export function Reconhecimentos() {
  return (
    <section id="reconhecimentos" className="shell section split">
      <h2>Reconhecimentos</h2>
      <div className="recognition">
        {highlights.map(([title, href]) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer">
            <SiLinkedin aria-label="LinkedIn" />{title}<FiArrowUpRight aria-hidden />
          </a>
        ))}
        <details>
          <summary>Certificações <FiPlus aria-hidden /></summary>
          {credentials.map(({ name, issuer, year, href }) => (
            <a key={name} className="credential" href={href} target="_blank" rel="noopener noreferrer">
              <div>{name}<span>{issuer} · {year}</span></div>
              <FiArrowUpRight aria-hidden />
            </a>
          ))}
        </details>
      </div>
    </section>
  )
}
