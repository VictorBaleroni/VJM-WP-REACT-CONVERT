import { perguntas } from '../dados.js'
import { BotaoWhatsApp, Titulo } from './ui.jsx'

export default function Perguntas() {
  return (
    <section className="relative isolate overflow-hidden px-4 py-16">
      {/* motoniveladora grande e escurecida, ao fundo, espelhada, no canto esquerdo */}
      <img
        src="/img/categorias/2026-07-Motoniveladoras-img-web.webp"
        alt=""
        loading="lazy"
        className="pointer-events-none absolute top-6 -left-[25%] -z-10 w-[150%] max-w-none -scale-x-100 opacity-40 brightness-50 sm:-left-[10%] sm:w-[110%] lg:top-1/2 lg:-left-[15%] lg:w-[min(72%,1100px)] lg:-translate-y-1/2"
      />
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <Titulo>Perguntas Frequentes</Titulo>
        <div className="w-full space-y-3">
          {perguntas.map(([pergunta, resposta]) => (
            <details key={pergunta} className="group rounded-lg border border-white/10 bg-white/5 px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {pergunta}
                <span className="text-2xl text-ambar group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-white/70">{resposta}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 mb-6 text-center text-white/70">
          Ainda ficou com alguma dúvida? Nossa equipe está pronta para ajudar você a encontrar a
          peça certa para sua máquina.
        </p>
        <BotaoWhatsApp>Falar com um especialista</BotaoWhatsApp>
      </div>
    </section>
  )
}
