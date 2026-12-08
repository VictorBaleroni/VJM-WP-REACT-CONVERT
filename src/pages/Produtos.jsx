import { Link, useSearchParams } from 'react-router'
import { filtrarProdutos } from '../busca.js'
import { IconeWhatsApp } from '../components/ui.jsx'
import { whatsappUrl } from '../config.js'

const grade =
  'bg-[linear-gradient(to_right,rgb(232_160_40/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(232_160_40/0.07)_1px,transparent_1px)] bg-[size:48px_48px]'

export default function Produtos() {
  // a busca fica no endereço (/produtos?busca=filtros), então dá para compartilhar o link
  const [parametros, setParametros] = useSearchParams()
  const busca = parametros.get('busca') ?? ''
  const resultado = filtrarProdutos(busca)

  return (
    <>
      <nav aria-label="Você está em" className="border-b border-[#41413e] bg-[#303030] px-5 text-[15px] text-[#898989]">
        <Link to="/" className="hover:text-[#c8c8c8]">início</Link>
        <span className="mx-1.5">&gt;</span>
        <span className="text-[#c8c8c8]">Produtos</span>
      </nav>

      <div className="relative bg-grafite px-4 py-12 text-center">
        <div className={`pointer-events-none absolute inset-0 ${grade}`} />
        <div className="relative motion-safe:animate-surgir">
          <h1 className="text-2xl tracking-wide text-ambar uppercase sm:text-[32px]">
            Peças para Máquinas Pesadas
          </h1>
          <p className="mt-2 text-[#a0a8b5]">Componentes de alta durabilidade para a sua frota</p>
          <input
            type="search"
            value={busca}
            onChange={(e) =>
              setParametros(e.target.value ? { busca: e.target.value } : {}, { replace: true, preventScrollReset: true })
            }
            placeholder="Buscar por categoria..."
            aria-label="Filtrar categorias"
            className="mt-6 w-full max-w-[500px] rounded-md border-2 border-[#555] bg-[#303030] px-5 py-3 outline-none focus:border-ambar"
          />
        </div>
      </div>

      <div className="bg-[#f4f3ef] px-4 py-8 text-grafite">
        <div className="mx-auto max-w-[1000px] border-t border-[#dcdcdc] pt-8">
          {resultado.length === 0 && (
            <p role="status" className="py-10 text-center font-semibold">
              Nenhuma categoria encontrada para “{busca}”.{' '}
              <a
                href={whatsappUrl(`Olá! Vim pelo site e estou procurando: ${busca}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ambar decoration-2 underline-offset-4"
              >
                Pergunte pelo WhatsApp
              </a>
            </p>
          )}

          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-[30px]">
            {resultado.map((p) => (
              <li
                key={p.nome}
                className="relative flex flex-col overflow-hidden rounded-lg border border-[#41413e] bg-grafite text-white transition hover:-translate-y-1 hover:border-ambar hover:shadow-xl"
              >
                <span className="absolute top-3 left-3 rounded bg-ambar px-2 py-1 text-[11px] font-bold uppercase md:text-xs">
                  {p.categoria}
                </span>
                <div className="flex aspect-square items-center justify-center bg-white">
                  <Link to={`/${p.slug}`} tabIndex={-1} className="size-full">
                    <img src={p.imagem} alt={p.nome} loading="lazy" className="size-full object-contain" />
                  </Link>
                </div>
                <div className="flex flex-1 flex-col items-center justify-between gap-3 p-3 text-center md:p-5">
                  <h2 className="text-sm md:text-xl">{p.nome}</h2>
                  <Link
                    to={`/${p.slug}`}
                    aria-label={`Abrir ${p.nome}`}
                    className="w-full max-w-[250px] rounded border-2 border-ambar py-2 text-sm font-bold text-ambar uppercase transition-colors hover:bg-ambar hover:text-white"
                  >
                    Abrir
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp"
        className="fixed right-4 bottom-4 z-40 flex size-[60px] items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition hover:scale-110 hover:shadow-[0_0_20px_2px_rgb(37_211_102/0.35)] [&_svg]:size-7"
      >
        <IconeWhatsApp />
      </a>
    </>
  )
}
