"use client"

import { useEffect, useRef, useState } from "react"
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi"
import { Brand } from "./Brand"

const links = [
  ["inicio", "Início"],
  ["projetos", "Projetos"],
  ["sobre", "Sobre"],
  ["reconhecimentos", "Reconhecimentos"],
  ["contato", "Contato"],
]

export function Navbar() {
  const [active, setActive] = useState("inicio")
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id))
    const update = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      const current = sections.filter(s => s && s.getBoundingClientRect().top <= 135).at(-1)
      setActive(atEnd ? "contato" : current?.id ?? "inicio")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <header className="site-header" onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false)
        button.current?.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }} onClick={event => {
      if ((event.target as Element).closest("a")) setOpen(false)
    }}>
      <div className="shell bar">
        <Brand />
        <button ref={button} type="button" className="menu" aria-controls="navigation"
          aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}
          onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="navigation" aria-label="Principal" data-open={open}>
          {links.map(([id, text]) => (
            <a href={"#" + id} key={id} aria-current={active === id ? "location" : undefined}>
              {text}
            </a>
          ))}
        </nav>
        <a href="#contato" className="button schedule">Agendar conversa <FiArrowUpRight aria-hidden /></a>
      </div>
    </header>
  )
}
