"use client"

import { useEffect } from "react"
import { FiArrowUpRight, FiPlus } from "react-icons/fi"
import { awards, codeProjects, github } from "../portfolio"

const projects = [
  ...awards.map(project => ({
    ...project, links: [[project.link, project.href]],
  })),
  {
    id: "datawashes",
    name: "dataWASHES",
    subject: "Pesquisa e dados",
    detail: "Como parte da equipe do GESID, ajudei a desenvolver uma API aberta para consultar os artigos do WASHES, evento da Sociedade Brasileira de Computação. No estudo que publicamos, avaliamos como os participantes usavam a API para realizar tarefas de pesquisa.",
    result: "11 dos 13 participantes deram a nota máxima à experiência com a API.",
    links: [
      ["Ler artigo", "https://sol.sbc.org.br/index.php/washes/article/view/35918"],
      ["Explorar dados", "https://datawashes.pythonanywhere.com/#/"],
      ["GitHub", "https://github.com/gesid/dataWASHES"],
    ],
  },
  ...codeProjects.map(project => ({
    name: project.name,
    id: project.href.split("/").pop(),
    subject: project.type,
    detail: project.summary,
    result: "",
    links: [["Ver no GitHub", project.href]],
  })),
]

export function ProjetosSection() {
  useEffect(() => {
    // Open the project even when arriving directly from a shared award link.
    function revealProject() {
      const target = document.getElementById(window.location.hash.slice(1))
      if (target instanceof HTMLDetailsElement) target.open = true
    }
    revealProject()
    window.addEventListener("hashchange", revealProject)
    return () => window.removeEventListener("hashchange", revealProject)
  }, [])

  return (
    <section id="projetos" className="shell section projects">
      <h2>Projetos em destaque</h2>
      {projects.map(({ id, name, subject, detail, result, links }, index) => (
        <details key={name} id={id} onToggle={({ currentTarget }) => {
          // A closed project should be reachable again from the same award link.
          if (!currentTarget.open && window.location.hash === "#" + id) {
            window.history.replaceState(null, "", window.location.pathname + window.location.search)
          }
        }}>
          <summary>
            <span className="index" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
            <span className="project-title">{name}</span>
            <span className="subject">{subject}</span>
            <FiPlus aria-hidden />
          </summary>
          <div className="story">
            <p>{detail}</p>
            {result && <p>{result}</p>}
            <div className="links">
              {links.map(([label, href]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                  {label} <FiArrowUpRight aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </details>
      ))}
      <div className="links">
        <a href={github + "?tab=repositories"} target="_blank" rel="noopener noreferrer">
          Ver mais no GitHub <FiArrowUpRight aria-hidden />
        </a>
      </div>
    </section>
  )
}
