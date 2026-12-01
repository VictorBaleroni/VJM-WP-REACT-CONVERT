import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import Esteira from '../components/Esteira.jsx'
import Galeria from '../components/Galeria.jsx'
import { BotaoWhatsApp } from '../components/ui.jsx'
import { marcas } from '../dados.js'
import dados from '../dados-categorias.json'
import { produtos } from '../produtos.js'

const grade =
  'bg-[linear-gradient(to_right,rgb(232_160_40/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(232_160_40/0.06)_1px,transparent_1px)] bg-[size:48px_48px]'
const iconesVantagens = ['/img/new-box.png', '/img/new-suporte.png', '/img/mult-uni.png', '/img/new-correio.png']

// título com palavras em destaque
const Partes = ({ lista }) =>
  lista.map(([texto, destaque], i) => (
    <span key={i} className={destaque ? 'text-ambar' : undefined}>
      {texto}
    </span>
  ))

function CabecalhoEscuro({ titulo, texto }) {
  return (
    <div className="mb-8 px-4 text-center">
      <h2 className="font-display text-4xl tracking-wide sm:text-5xl">{titulo}</h2>
      <div className="mx-auto mt-4 h-[3px] w-20 bg-ambar" />
      <p className="mt-5 text-white/60">{texto}</p>
    </div>
  )
}

function Pagina({ slug, pagina }) {
  const { solucao, linha, fluxo, vantagens, galeria, ajuda, perguntas, mensagem } = pagina
  const nome = produtos.find((p) => p.slug === slug).nome

  useEffect(() => {
    const anterior = document.title
    document.title = `${nome} | VJM Peças`
    return () => {
      document.title = anterior
    }
  }, [nome])

  const Botao = ({ children, className = '' }) => (
    <BotaoWhatsApp mensagem={mensagem ?? undefined} className={className}>
      {children}
    </BotaoWhatsApp>
  )

  return (
    <>
      <nav aria-label="Você está em" className="border-b border-[#41413e] bg-[#303030] px-5 text-[15px] text-[#898989]">
        <Link to="/" className="hover:text-[#c8c8c8]">início</Link>
        <span className="mx-1.5">&gt;</span>
        <Link to="/produtos" className="hover:text-[#c8c8c8]">produtos</Link>
        <span className="mx-1.5">&gt;</span>
        <span className="text-[#c8c8c8]">{nome}</span>
      </nav>

      {/* apresentação */}
      <section className={`px-4 py-12 ${grade}`}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div className="motion-safe:animate-surgir">
            <div className="border-l-4 border-ambar pl-5">
              <p className="text-xs font-bold tracking-[0.2em] text-ambar uppercase">Linha de produtos</p>
              <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">
                <Partes lista={pagina.titulo} />
              </h1>
            </div>
            <p className="mt-6 max-w-md text-white/70">{pagina.descricao}</p>
            <ul className="mt-5 space-y-2 text-sm font-semibold">
              {pagina.destaques.map((d) => (
                <li key={d} className="flex items-center gap-2">
                  <span className="flex size-4 items-center justify-center rounded-full bg-ambar text-[10px] text-grafite">✓</span>
                  {d}
                </li>
              ))}
            </ul>
            <Botao className="mt-8">Falar com um Especialista</Botao>
          </div>
          <div style={{ animationDelay: '250ms' }} className="relative p-5 motion-safe:animate-surgir">
            <span className="absolute top-0 left-0 size-6 border-t-2 border-l-2 border-ambar" />
            <span className="absolute right-0 bottom-0 size-6 border-r-2 border-b-2 border-ambar" />
            <img src={pagina.imagem} alt={nome} className="aspect-[4/3] w-full rounded bg-white object-contain" />
          </div>
        </div>
      </section>

      {/* só mangueiras hidráulicas tem este bloco */}
      {solucao && (
        <section className="border-t border-white/10 bg-[#1a1a1a] px-4 py-14">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl">
                <Partes lista={solucao.titulo} />
              </h2>
              {solucao.paragrafos.map((p) => (
                <p key={p} className="mt-4 text-white/70">{p}</p>
              ))}
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-6">
              <h3 className="mb-5 font-display text-2xl text-ambar">O que oferecemos</h3>
              <ul className="space-y-5">
                {solucao.itens.map((item) => (
                  <li key={item.titulo} className="flex gap-4">
                    <img src={item.icone} alt="" className="size-10 object-contain" />
                    <div>
                      <strong>{item.titulo}</strong>
                      <p className="text-sm text-white/60">{item.texto}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* nossa linha */}
      <section className="bg-[#f5f5f5] px-4 py-14 text-grafite">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-ambar uppercase">— Nossa Linha —</p>
            <h2 className="mt-2 font-display text-4xl">
              <Partes lista={linha.titulo} />
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {linha.cartoes.map((c) => (
              <li key={c.titulo} className="rounded-lg border border-black/10 bg-white p-6 transition hover:-translate-y-1 hover:border-ambar hover:shadow-lg">
                <img src={c.icone} alt="" loading="lazy" className="size-11 rounded-full bg-[#fdf3dd] object-contain p-1.5" />
                <h3 className="mt-4 font-bold">{c.titulo}</h3>
                <p className="mt-2 text-sm text-grafite/70">{c.texto}</p>
                <p className="mt-3 text-xs font-bold text-ambar uppercase">Sob consulta →</p>
              </li>
            ))}
            <li className="flex flex-col items-start rounded-lg bg-grafite p-6 text-white">
              <h3 className="font-bold">Não sabe qual escolher?</h3>
              <p className="mt-2 mb-5 text-sm text-white/70">
                Envie a medida, foto ou referência da peça e nossa equipe te ajuda a encontrar a solução certa.
              </p>
              <Botao className="mt-auto w-full">Falar no WhatsApp</Botao>
            </li>
          </ul>
        </div>
      </section>

      {/* fluxo */}
      {fluxo.length > 0 && (
        <section className={`bg-grafite px-4 py-12 ${grade}`}>
          <h2 className="mb-8 text-center font-display text-3xl">
            Nosso <span className="text-ambar">Fluxo</span>
          </h2>
          <ol className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {fluxo.map((passo, i) => (
              <li key={passo.titulo} className="relative border-t border-white/20 pt-6 pr-6">
                <span className="absolute -top-1 left-0 size-2 rounded-full bg-ambar" />
                <span className="text-xs font-bold">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 font-bold">{passo.titulo}</h3>
                <p className="mt-1 text-sm text-white/60">{passo.texto}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* vantagens */}
      <section className="bg-white px-4 py-14 text-grafite">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-widest text-ambar uppercase">Vantagens VJM</p>
            <h2 className="mt-1 font-display text-4xl">Por que comprar na VJM?</h2>
            <ul className="mt-6 space-y-5">
              {vantagens.map((v, i) => (
                <li key={v.titulo} className="flex gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-grafite">
                    <img src={iconesVantagens[i]} alt="" className="size-7 object-contain" />
                  </span>
                  <div>
                    <h3 className="font-bold">{v.titulo}</h3>
                    <p className="text-sm text-grafite/60">{v.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <Galeria fotos={galeria} nome={nome} />
        </div>
      </section>

      {/* máquinas e marcas */}
      {pagina.maquinas && (
        <section className="bg-[#1a1a1a] py-14">
          <CabecalhoEscuro titulo="Diferentes Máquinas e Marcas" texto="Soluções para aplicações em diferentes tipos de máquinas pesadas" />
          <Esteira velocidade={40}>
            {(copia) =>
              dados.maquinas.map(([maquina, foto]) => (
                <li key={maquina} className="relative h-44 w-56 shrink-0 overflow-hidden rounded-lg bg-white/10">
                  <img src={foto} alt={copia ? '' : maquina} className="size-full object-cover" />
                  <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent px-3 pt-8 pb-2 font-display text-xl">
                    {maquina}
                  </p>
                </li>
              ))
            }
          </Esteira>
          <p className="mt-10 mb-6 px-4 text-center text-white/60">
            Trabalhamos com soluções para diferentes marcas e modelos de máquinas pesadas
          </p>
          <Esteira velocidade={60} invertida>
            {(copia) => (
              <>
                {marcas.map(([marca, arquivo]) => (
                  <li key={marca} className="flex h-24 w-40 shrink-0 items-center justify-center rounded-lg bg-white p-3">
                    <img src={`/img/${arquivo}`} alt={copia ? '' : marca} className="max-h-full max-w-full object-contain grayscale" />
                  </li>
                ))}
                <li className="flex h-24 w-40 shrink-0 items-center justify-center rounded-lg border border-ambar font-display text-xl text-ambar">
                  Entre outras
                </li>
              </>
            )}
          </Esteira>
          <div className="mt-10 flex justify-center px-4">
            <Botao>Consultar pelo WhatsApp</Botao>
          </div>
        </section>
      )}

      {/* ajuda */}
      {ajuda && (
        <section className="bg-white px-4 py-12 text-grafite">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-2xl border border-ambar/20 bg-[#fffaf0] p-8 shadow-sm md:flex-row md:px-12">
            <span className="flex size-32 shrink-0 items-center justify-center rounded-full bg-grafite text-ambar">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>
            </span>
            <div>
              <h2 className="font-display text-4xl">
                <Partes lista={ajuda} />
              </h2>
              <p className="mt-1 font-semibold">Não tem problema.</p>
              <p className="mt-3 text-grafite/70">
                Envie uma <strong>foto</strong>, <strong>medida</strong>, <strong>referência da peça</strong> ou{' '}
                <strong>informações da máquina</strong> para nossa equipe. Nós ajudamos você a identificar a solução
                mais adequada para sua necessidade.
              </p>
              <Botao className="mt-6">Enviar Foto pelo WhatsApp</Botao>
            </div>
          </div>
        </section>
      )}

      {/* outros produtos */}
      <section className="bg-grafite">
        <h2 className="py-3 text-center text-2xl font-bold uppercase">Pronta Entrega Para Todo Brasil</h2>
        <div className="bg-ambar py-6">
          <Esteira velocidade={50}>
            {(copia) =>
              produtos.map((p) => (
                <li key={p.slug} className="w-40 shrink-0">
                  <Link
                    to={`/${p.slug}`}
                    tabIndex={copia ? -1 : undefined}
                    className="flex h-full flex-col items-center rounded bg-white p-3 text-center text-sm text-grafite transition hover:shadow-lg"
                  >
                    <img src={p.imagem} alt="" className="aspect-square w-full object-contain" />
                    <span className="mt-2">{p.nome}</span>
                  </Link>
                </li>
              ))
            }
          </Esteira>
        </div>
      </section>

      {/* perguntas */}
      <section className={`px-4 py-14 ${grade}`}>
        <CabecalhoEscuro titulo="Perguntas Frequentes" texto="Tire suas dúvidas" />
        <div className="mx-auto max-w-3xl">
          {perguntas.map(([pergunta, resposta]) => (
            <details key={pergunta} name="perguntas" className="group border-t border-white/10 py-4 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold">
                {pergunta}
                <span className="text-2xl text-ambar group-open:rotate-45">+</span>
              </summary>
              {resposta.map((p) => (
                <p key={p} className="mt-3 text-sm text-white/70">{p}</p>
              ))}
            </details>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-5 text-center">
          <p className="max-w-md text-sm text-white/60">
            Ainda ficou com alguma dúvida? Nossa equipe está pronta para ajudar você a encontrar a peça certa para sua
            máquina.
          </p>
          <Botao>Falar com um Especialista</Botao>
        </div>
      </section>
    </>
  )
}

export default function Categoria() {
  const { slug } = useParams()
  const pagina = Object.hasOwn(dados.paginas, slug) ? dados.paginas[slug] : null
  if (!pagina) return <Navigate to="/" replace />
  // key: reinicia galeria e perguntas ao trocar de produto
  return <Pagina key={slug} slug={slug} pagina={pagina} />
}
