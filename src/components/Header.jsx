import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { filtrarProdutos } from '../busca.js'

const links = [
  { id: 'inicio', nome: 'Início', para: '/' },
  { id: 'produtos', nome: 'Produtos', para: '/produtos' },
  { id: 'empresa', nome: 'Empresa', para: '/#empresa' },
  { id: 'contato', nome: 'Contato', para: '/#contato' },
]

// campo de busca com lista de sugestões
function Busca({ compacta, visivel, aoAbrir }) {
  const [texto, setTexto] = useState('')
  const [aberta, setAberta] = useState(false)
  const navegar = useNavigate()
  const sugestoes = texto.trim() ? filtrarProdutos(texto) : []

  function abrir(caminho) {
    setTexto('')
    setAberta(false)
    navegar(caminho)
    aoAbrir()
  }

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        if (texto.trim()) abrir(`/produtos?busca=${encodeURIComponent(texto.trim())}`)
      }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setAberta(false)}
      onKeyDown={(e) => e.key === 'Escape' && setAberta(false)}
      className={`relative w-full lg:block lg:w-[300px] ${visivel ? 'block' : 'hidden'}`}
    >
      <input
        type="search"
        value={texto}
        onChange={(e) => {
          setTexto(e.target.value)
          setAberta(true)
        }}
        onFocus={() => setAberta(true)}
        placeholder="Buscar por categoria..."
        aria-label="Buscar por categoria"
        className={`${compacta ? 'h-9' : 'h-[42px]'} w-full transition-[height] duration-300 rounded-[3px] border border-white/25 bg-white/5 px-4 font-nav text-[15px] text-white outline-none placeholder:text-white/40 focus:border-ambar`}
      />
      {aberta && sugestoes.length > 0 && (
        <ul className="absolute inset-x-0 top-full z-10 max-h-[300px] overflow-y-auto rounded-b border border-[#555] bg-[#303030] shadow-lg">
          {sugestoes.map((p) => (
            <li key={p.nome}>
              <button
                type="button"
                onClick={() => abrir(`/${p.slug}`)}
                className="flex w-full cursor-pointer items-center gap-4 border-b border-white/10 p-2.5 text-left text-sm font-semibold hover:bg-[#555]"
              >
                <img src={p.imagem} alt="" className="size-10 rounded bg-white object-cover" />
                {p.nome}
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [secao, setSecao] = useState('inicio')
  const [menuAberto, setMenuAberto] = useState(false)
  const ativo = pathname === '/' ? secao : 'produtos'
  const [compacta, setCompacta] = useState(false)

  // encolhe o cabeçalho ao rolar; os dois limites diferentes evitam que ele fique tremendo
  useEffect(() => {
    function medir() {
      setCompacta((antes) => window.scrollY > (antes ? 10 : 80))
    }
    medir()
    window.addEventListener('scroll', medir, { passive: true })
    return () => window.removeEventListener('scroll', medir)
  }, [])

  // na página inicial, destaca no menu a seção que está na tela
  useEffect(() => {
    if (pathname !== '/') return
    function atualizar() {
      const noFim = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      const visivel = links.findLast(({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= 140)
      setSecao(noFim ? 'contato' : (visivel?.id ?? 'inicio'))
    }
    atualizar()
    window.addEventListener('scroll', atualizar, { passive: true })
    return () => window.removeEventListener('scroll', atualizar)
  }, [pathname])

  return (
    <header className={`sticky top-0 z-50 border-b border-white/20 bg-grafite transition-shadow duration-300 ${compacta ? 'shadow-lg shadow-black/40' : ''}`}>
      <div className={`flex flex-wrap items-center gap-x-5 px-4 transition-all duration-300 md:px-[30px] ${compacta ? 'gap-y-2 py-2 md:min-h-[52px]' : 'gap-y-3 py-3 md:min-h-[81px]'}`}>
        <Link to="/" onClick={() => setMenuAberto(false)} className="shrink-0">
          <img src="/img/logo.png" alt="VJM Peças" className={`transition-all duration-300 ${compacta ? 'w-[70px] md:w-[78px]' : 'w-[100px] md:w-[120px]'}`} />
        </Link>

        <button
          type="button"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          className="ml-auto cursor-pointer p-2 lg:hidden"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={menuAberto ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>

        <Busca compacta={compacta} visivel={menuAberto} aoAbrir={() => setMenuAberto(false)} />

        <nav
          id="menu-principal"
          className={`${menuAberto ? 'flex' : 'hidden'} w-full flex-col items-start gap-3 pb-2 lg:ml-auto lg:flex lg:w-auto lg:flex-row lg:gap-[15px] lg:pb-0`}
        >
          {links.map(({ id, nome, para }) => (
            <Link
              key={id}
              to={para}
              onClick={() => setMenuAberto(false)}
              aria-current={ativo === id ? 'page' : undefined}
              className={`border-b-2 px-[5px] pb-1 font-nav text-lg transition-colors hover:border-ambar hover:text-ambar ${
                ativo === id ? 'border-ambar text-ambar' : 'border-white text-white'
              }`}
            >
              {nome}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
