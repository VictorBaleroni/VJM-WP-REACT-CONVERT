import { Link } from 'react-router'
import { categorias } from '../dados.js'

function Seta({ espessura = 2.6, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={espessura}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

export default function Catalogo() {
  return (
    <section id="produtos" className="scroll-mt-20 bg-white px-5 py-10 font-nav text-[#1a1a1a]">
      <div className="mx-auto mb-[55px] max-w-[720px] text-center">
        <span className="mb-4 inline-block rounded-[30px] bg-[#e8a020]/12 px-4 py-1.5 text-[0.78rem] font-bold tracking-[1.5px] text-[#e8a020] uppercase">
          Catálogo
        </span>
        <h2 className="mb-[14px] font-display text-[clamp(1.9rem,4.8vw,3rem)] leading-[1.2] tracking-[2px] text-[#1a1a1a] uppercase">
          Nossos <span className="text-[#e8a020]">Produtos</span>
        </h2>
        <p className="text-base leading-[1.7] text-[#666]">
          Mangueiras, conexões, terminais e componentes hidráulicos prontos para atender diferentes
          marcas, modelos e aplicações de máquinas pesadas.
        </p>
      </div>

      <div className="mx-auto grid max-w-[1150px] grid-cols-1 gap-[26px] min-[641px]:grid-cols-2 min-[951px]:grid-cols-4">
        {categorias.map((c) => (
          <Link
            key={c.slug}
            to={`/${c.slug}`}
            className="group relative block h-[200px] overflow-hidden rounded-[18px] bg-[#eee] shadow-[0_8px_22px_rgba(0,0,0,0.06)] [transition:translate_0.4s_ease,box-shadow_0.4s_ease] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(to_top,rgba(0,0,0,0.75)_0%,rgba(0,0,0,0.15)_60%,transparent_100%)] hover:-translate-y-2 hover:shadow-[0_18px_36px_rgba(232,160,32,0.22)] focus-visible:-translate-y-2 focus-visible:shadow-[0_18px_36px_rgba(232,160,32,0.22)] min-[641px]:h-[240px]"
          >
            <img
              src={c.imagem}
              alt={c.alt}
              decoding="async"
              loading="lazy"
              className="block size-full object-cover brightness-95 saturate-95 [transition:scale_0.6s_ease,filter_0.4s_ease] group-hover:scale-[1.08] group-hover:brightness-100 group-hover:saturate-100 group-focus-visible:scale-[1.08] group-focus-visible:brightness-100 group-focus-visible:saturate-100"
            />
            <div className="absolute right-[18px] bottom-[18px] left-[18px] z-2 flex items-end justify-between gap-2.5">
              <div>
                <span className="mb-1 block text-[0.72rem] font-bold tracking-[1.2px] text-[#e8a020] uppercase">
                  {c.linha}
                </span>
                <h3 className="font-display text-[1.3rem] leading-[1.2] tracking-[0.5px] text-white uppercase">
                  {c.nome}
                </h3>
              </div>
              <div className="flex size-[38px] shrink-0 -translate-x-2 items-center justify-center rounded-full bg-[#e8a020] opacity-0 [transition:opacity_0.35s_ease,translate_0.35s_ease] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                <Seta className="size-[18px] text-[#1a1a1a]" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mx-auto mt-[55px] flex max-w-[1150px] flex-col flex-wrap items-center justify-between gap-[30px] rounded-[22px] border border-[#f0e4cc] bg-[linear-gradient(120deg,#fffaf0_0%,#ffffff_70%)] px-[26px] py-[34px] text-center min-[641px]:flex-row min-[641px]:px-[45px] min-[641px]:py-[40px] min-[641px]:text-left">
        <div className="min-w-[260px] flex-1">
          <h4 className="mb-2 font-display text-[1.5rem] leading-[1.2] tracking-[0.5px] text-[#1a1a1a] uppercase">
            Ainda não encontrou o que precisa?
          </h4>
          <p className="mx-auto max-w-[480px] text-[0.94rem] leading-[1.6] text-[#666] min-[641px]:mx-0">
            Temos <strong className="font-bold text-[#e8a020]">muito mais itens</strong> no catálogo
            completo para diversas marcas e modelos de máquinas.
          </p>
        </div>

        <Link
          to="/produtos"
          className="group inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-[50px] bg-[#1a1a1a] px-8 py-[17px] font-display text-[1.05rem] leading-[1.5] tracking-[1.5px] text-white uppercase shadow-[0_8px_22px_rgba(0,0,0,0.18)] [transition:translate_0.3s_ease,box-shadow_0.3s_ease,background-color_0.3s_ease,gap_0.3s_ease,color_0.3s_ease] hover:gap-[18px] hover:-translate-y-[3px] hover:bg-[#e8a020] hover:text-[#1a1a1a] hover:shadow-[0_14px_30px_rgba(232,160,32,0.35)] min-[641px]:w-auto"
        >
          Veja Mais Produtos
          <Seta
            espessura={2.4}
            className="size-5 shrink-0 [transition:translate_0.3s_ease] group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  )
}
