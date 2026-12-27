import { FiArrowDown } from "react-icons/fi"
import { SocialLinks } from "./Brand"
import { Portrait, Waves } from "./Portrait"

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="nome">
      <Waves />
      <div className="shell hero-inner">
        <div className="intro">
          <div className="location"><span aria-hidden /> Natal, RN · Brasil</div>
          <h1 id="nome">Antônio Neto</h1>
          <p className="role">Desenvolvedor Full Stack <span>&amp;</span> Pesquisador</p>
          <p className="bio">Crio sistemas, automações e soluções de IA.</p>
          <div className="actions">
            <a href="#projetos" className="button">Ver projetos <FiArrowDown aria-hidden /></a>
            <SocialLinks />
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  )
}
