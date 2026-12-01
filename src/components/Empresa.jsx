import { diferenciais, motivos } from '../dados.js'
import { Titulo } from './ui.jsx'
import Video from './Video.jsx'

export default function Empresa() {
  return (
    <section id="empresa" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-[1fr_300px] lg:gap-16">
        <div>
          <p className="text-sm font-bold tracking-[0.15em] text-ambar uppercase">VJM Umuarama</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl">Estrutura preparada para atender você.</h2>
          <p className="mt-4 text-lg text-white/70">
            Estoque amplo, corredores organizados, equipe especializada, atendimento ágil e
            expedição eficiente para entregar peças para máquinas pesadas em todo o Brasil.
          </p>
        </div>
        <Video arquivo="/video/estrutura.mp4" rotulo="Vídeo da estrutura da VJM" />
      </div>

      <div className="bg-[#f5f5f5] px-4 py-16 text-grafite">
        <div className="mx-auto max-w-6xl">
          <ul className="mb-16 grid gap-5 sm:grid-cols-3">
            {diferenciais.map((d) => (
              <li key={d.titulo} className="flex flex-col items-center gap-4 rounded-lg border-b-4 border-ambar bg-white p-6 text-center font-bold shadow-md">
                <img src={d.icone} alt="" className="h-14 w-14 object-contain" />
                {d.titulo}
              </li>
            ))}
          </ul>

          <Titulo claro>Por que comprar na VJM?</Titulo>
          <ul className="flex flex-wrap justify-center gap-5">
            {motivos.map((m) => (
              <li key={m.titulo} className="w-full rounded-lg border-b-4 border-ambar bg-white p-6 shadow-md sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
                <img src={m.icone} alt="" className="mb-4 h-9 w-9 object-contain" />
                <h3 className="font-bold">{m.titulo}</h3>
                <p className="mt-2 text-sm text-grafite/70">{m.texto}</p>
              </li>
            ))}
          </ul>

          <div className="mt-16 grid items-center gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
            <Video arquivo="/video/historia.mp4" rotulo="Vídeo sobre a história da VJM" />
            <div>
              <p className="text-sm font-bold tracking-[0.15em] text-ambar uppercase">Conheça a história da VJM</p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl">
                Mais de 20 anos de dedicação ao mercado de máquinas pesadas.
              </h2>
              <p className="mt-4 text-lg text-grafite/70">
                Conheça a trajetória da VJM, os desafios enfrentados ao longo dos anos e os valores que
                fizeram da empresa uma referência no segmento de peças para máquinas pesadas.
              </p>
              <dl className="mt-8 flex gap-12">
                {[['20+', 'Anos de mercado'], ['BR', 'Todo o Brasil']].map(([valor, legenda]) => (
                  <div key={legenda} className="flex flex-col-reverse">
                    <dt className="text-sm text-grafite/70">{legenda}</dt>
                    <dd className="font-display text-5xl text-ambar">{valor}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
