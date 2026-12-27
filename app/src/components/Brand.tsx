import Image from "next/image"
import { SiGithub, SiLinkedin } from "react-icons/si"
import { github, linkedin } from "../portfolio"

export function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Antônio Neto, início">
      <Image src="/favicon.ico" alt="" width={48} height={48} unoptimized loading="eager" />
    </a>
  )
}

export function SocialLinks() {
  return (
    <div className="socials">
      <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub de Antônio Neto">
        <SiGithub aria-hidden />
      </a>
      <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Antônio Neto">
        <SiLinkedin aria-hidden />
      </a>
    </div>
  )
}
