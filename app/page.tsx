import { Navbar } from "./src/components/Navbar"
import { HeroSection } from "./src/components/HeroSection"
import { ProjetosSection } from "./src/components/ProjetosSection"
import { SobreSection } from "./src/components/SobreSection"
import { Premios, Reconhecimentos } from "./src/components/Reconhecimentos"
import { ContatoSection } from "./src/components/ContatoSection"
import { Footer } from "./src/components/Footer"

export default function Home() {
  return (
    <>
      <a className="skip" href="#projetos">Pular para os projetos</a>
      <Navbar />
      <main>
        <div id="inicio">
          <HeroSection />
          <Premios />
        </div>
        <ProjetosSection />
        <SobreSection />
        <Reconhecimentos />
        <ContatoSection />
      </main>
      <Footer />
    </>
  )
}
