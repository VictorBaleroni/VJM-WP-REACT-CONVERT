import { Link } from 'react-router'
import { categorias } from '../dados.js'
import FotoRecortada from './FotoRecortada.jsx'
import { Titulo } from './ui.jsx'

export default function Catalogo() {
  return (
    <section id="produtos" className="scroll-mt-20 bg-[#f5f5f5] px-4 py-16 text-grafite">
      <div className="mx-auto max-w-6xl">
        <Titulo sobre="Catálogo" claro>
          Nossos Produtos
        </Titulo>
        <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-grafite/70">
          Mangueiras, conexões, terminais e componentes hidráulicos prontos para atender diferentes
          marcas, modelos e aplicações de máquinas pesadas.
        </p>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categorias.map((c) => (
            <li key={c.nome} className="flex flex-col overflow-hidden rounded-lg bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <Link to={`/${c.slug}`} tabIndex={-1}>
                <FotoRecortada formato="cartao" src={c.imagem} alt={c.nome} loading="lazy" />
              </Link>
              <div className="flex flex-1 flex-col border-t-4 border-ambar p-5">
                <p className="text-xs font-bold tracking-widest text-grafite/50 uppercase">{c.linha}</p>
                <h3 className="font-display text-3xl">{c.nome}</h3>
                <ul className="mt-2 mb-5 list-inside list-disc text-sm text-grafite/70 marker:text-ambar">
                  {c.itens.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link to={`/${c.slug}`} aria-label={`Ver ${c.nome}`} className="mt-auto font-bold hover:text-ambar">
                  Ver produtos →
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <h3 className="font-display text-3xl">Ainda não encontrou o que precisa?</h3>
          <p className="text-grafite/70">
            Temos muito mais itens no catálogo completo para diversas marcas e modelos de máquinas.
          </p>
          <Link to="/produtos" className="rounded-lg bg-ambar px-8 py-4 font-bold text-grafite transition hover:brightness-110">
            Veja Mais Produtos
          </Link>
        </div>
      </div>
    </section>
  )
}
