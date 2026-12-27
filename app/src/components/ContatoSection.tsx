import { FiArrowUpRight } from "react-icons/fi"
import { email } from "../portfolio"

export function ContatoSection() {
  return (
    <section id="contato" className="contact">
      <div className="shell section split">
        <div>
          <h2>Vamos conversar?</h2>
          <p>Conte um pouco sobre o que tem em mente. Se quiser marcar uma conversa, sugira um horário e eu confirmo por e-mail.</p>
          <a href={"mailto:" + email}>{email} <FiArrowUpRight aria-hidden /></a>
        </div>
        <form action={"https://formsubmit.co/" + email} method="POST">
          <label>Nome<input name="name" autoComplete="name" required /></label>
          <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
          <label>Dia e horário <span>(opcional)</span>
            <input type="text" name="horario" placeholder="Ex. terça, às 15h (Brasília)" />
          </label>
          <label>Mensagem<textarea name="message" rows={4} required /></label>
          <button type="submit" className="button">Enviar mensagem <FiArrowUpRight aria-hidden /></button>
        </form>
      </div>
    </section>
  )
}
