import { maquinas, marcas, passos } from '../dados.js'
import { BotaoWhatsApp, Titulo } from './ui.jsx'

export default function Atendimento() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#1a1a1a] px-4 py-16">
        {/* escavadeira grande e escurecida, ao fundo, do lado direito */}
        <img
          src="/img/categorias/2026-07-escavadeiras-img-web.webp"
          alt=""
          loading="lazy"
          className="pointer-events-none absolute top-6 -right-[25%] -z-10 w-[150%] max-w-none rotate-6 opacity-40 brightness-50 sm:-right-[10%] sm:w-[110%] lg:top-1/2 lg:-right-[15%] lg:w-[min(72%,1100px)] lg:-translate-y-1/2"
        />
        <div className="mx-auto flex max-w-6xl flex-col items-center">
          <Titulo>Máquinas Atendidas</Titulo>
          <ul className="flex flex-wrap justify-center gap-5">
            {maquinas.map((m) => (
              <li key={m.nome} className="flex w-36 flex-col items-center gap-3 rounded-lg border border-white/10 p-5 text-center text-sm font-semibold">
                <img src={m.icone} alt="" loading="lazy" className="h-16 w-16 object-contain" />
                {m.nome}
              </li>
            ))}
          </ul>
          <BotaoWhatsApp className="mt-10">Saiba Mais</BotaoWhatsApp>

          <h3 className="mt-14 mb-6 font-display text-3xl">Trabalhamos com diversas marcas</h3>
          <ul className="grid w-full grid-cols-2 gap-4 sm:grid-cols-5">
            {marcas.map(([nome, arquivo]) => (
              <li key={nome} className="flex h-24 items-center justify-center rounded-lg bg-white p-4">
                <img src={`/img/${arquivo}`} alt={nome} loading="lazy" className="max-h-full max-w-full object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#f5f5f5] px-4 py-16 text-grafite">
        <div className="mx-auto max-w-6xl">
          <Titulo sobre="Como funciona?" claro>
            Encontrar sua peça é simples.
          </Titulo>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {passos.map((p, i) => (
              <li key={p.titulo} className="rounded-lg bg-white p-6 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ambar font-display text-2xl">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-bold">{p.titulo}</h3>
                <p className="mt-2 text-sm text-grafite/70">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
