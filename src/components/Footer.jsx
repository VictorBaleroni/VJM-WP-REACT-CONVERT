import { Link } from 'react-router'
import { CONTATO, EMPRESA, whatsappUrl } from '../config.js'
import { IconeWhatsApp } from './ui.jsx'

const traco = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

function Svg({ children, size = 18, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0" {...props}>
      {children}
    </svg>
  )
}

const IconeTelefone = () => (
  <Svg {...traco}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </Svg>
)

const IconeEmail = () => (
  <Svg {...traco}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </Svg>
)

const IconeLocal = () => (
  <Svg {...traco}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Svg>
)

const IconeRelogio = () => (
  <Svg size={16} {...traco}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </Svg>
)

const IconeEmpresa = () => (
  <Svg size={16} {...traco}>
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <path d="M9 22v-4h6v4" />
    <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
  </Svg>
)

const IconeInstagram = () => (
  <Svg {...traco}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <path d="M17.5 6.5h.01" />
  </Svg>
)

const IconeFacebook = () => (
  <Svg fill="currentColor">
    <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
  </Svg>
)

const IconeLoja = () => (
  <Svg {...traco}>
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </Svg>
)

const IconeSeta = () => (
  <Svg size={14} {...traco}>
    <path d="m9 18 6-6-6-6" />
  </Svg>
)

const navegacao = [
  { nome: 'Início', para: '/' },
  { nome: 'Produtos', para: '/produtos' },
  { nome: 'Empresa', para: '/#empresa' },
  { nome: 'Contato', para: '/#contato' },
]

const redes = [
  {
    nome: 'WhatsApp',
    url: whatsappUrl(),
    icone: <span className="[&_svg]:size-[18px]"><IconeWhatsApp /></span>,
    hover: 'hover:border-[#25d366]/60 hover:bg-[#25d366]/15 hover:text-[#25d366]',
  },
  {
    nome: 'Instagram',
    url: CONTATO.instagram,
    icone: <IconeInstagram />,
    hover: 'hover:border-[#e1306c]/60 hover:bg-[#e1306c]/15 hover:text-[#f56040]',
  },
  {
    nome: 'Facebook',
    url: CONTATO.facebook,
    icone: <IconeFacebook />,
    hover: 'hover:border-[#1877f2]/60 hover:bg-[#1877f2]/15 hover:text-[#4e9af7]',
  },
  {
    nome: 'Mercado Livre',
    url: CONTATO.mercadoLivre,
    icone: <IconeLoja />,
    hover: 'hover:border-amarelo/60 hover:bg-amarelo/15 hover:text-amarelo',
  },
]

const mapaLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTATO.endereco)}`

export default function Footer() {
  return (
    <footer className="border-t-4 border-amarelo bg-[#141413] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-14 pb-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_1.2fr] lg:gap-12">
        {/* Coluna 1: Marca e redes */}
        <div className="flex flex-col items-start">
          <Link to="/" aria-label="Voltar ao início">
            <img src="/img/logo.png" alt="VJM Peças" loading="lazy" className="w-36" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
            Mais de 20 anos fornecendo peças técnicas para máquinas pesadas, com amplo estoque e envio ágil para todo o Brasil.
          </p>

          <div className="mt-6 flex items-center gap-2.5">
            {redes.map((rede) => (
              <a
                key={rede.nome}
                href={rede.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={rede.nome}
                title={rede.nome}
                className={`flex size-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/75 transition duration-200 hover:-translate-y-0.5 ${rede.hover}`}
              >
                {rede.icone}
              </a>
            ))}
          </div>
        </div>

        {/* Coluna 2: Navegação e horário */}
        <div>
          <h3 className="font-display text-2xl tracking-wide text-white">Navegação</h3>
          <div className="mt-1.5 mb-5 h-0.5 w-10 rounded-full bg-ambar" />
          <ul className="space-y-2.5 text-sm">
            {navegacao.map((item) => (
              <li key={item.nome}>
                <Link
                  to={item.para}
                  className="group inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-amarelo"
                >
                  <span className="text-ambar transition-transform group-hover:translate-x-0.5">
                    <IconeSeta />
                  </span>
                  {item.nome}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-7 rounded-lg border border-white/10 bg-white/[0.03] p-3.5 text-xs text-white/70">
            <p className="mb-2 flex items-center gap-2 font-bold tracking-wider text-ambar uppercase">
              <IconeRelogio />
              Horário de atendimento
            </p>
            <p className="flex justify-between gap-2 py-0.5">
              <span>Seg a Sex</span>
              <span className="font-semibold text-white/90">08h às 18h</span>
            </p>
            <p className="flex justify-between gap-2 py-0.5">
              <span>Sábado</span>
              <span className="font-semibold text-white/90">08h às 12h</span>
            </p>
          </div>
        </div>

        {/* Coluna 3: Contato e endereço */}
        <div className="sm:col-span-2 lg:col-span-1">
          <h3 className="font-display text-2xl tracking-wide text-white">Contato & Localização</h3>
          <div className="mt-1.5 mb-5 h-0.5 w-10 rounded-full bg-ambar" />

          <ul className="space-y-3.5 text-sm">
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 text-white/75 transition-colors hover:text-white"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-ambar/25 bg-ambar/10 text-ambar transition-colors group-hover:border-[#25d366]/40 group-hover:bg-[#25d366]/15 group-hover:text-[#25d366] [&_svg]:size-[18px]">
                  <IconeWhatsApp />
                </span>
                <span>
                  <span className="block text-[11px] font-bold tracking-wider text-white/45 uppercase">WhatsApp</span>
                  <span className="font-medium">{CONTATO.whatsapp}</span>
                </span>
              </a>
            </li>

            <li>
              <a
                href={CONTATO.telefoneUrl}
                className="group flex items-start gap-3 text-white/75 transition-colors hover:text-white"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-ambar/25 bg-ambar/10 text-ambar transition-colors group-hover:border-amarelo/50 group-hover:bg-amarelo/15 group-hover:text-amarelo">
                  <IconeTelefone />
                </span>
                <span>
                  <span className="block text-[11px] font-bold tracking-wider text-white/45 uppercase">Telefone</span>
                  <span className="font-medium">{CONTATO.telefone}</span>
                </span>
              </a>
            </li>

            <li>
              <a
                href={`mailto:${CONTATO.email}`}
                className="group flex items-start gap-3 text-white/75 transition-colors hover:text-white"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-ambar/25 bg-ambar/10 text-ambar transition-colors group-hover:border-amarelo/50 group-hover:bg-amarelo/15 group-hover:text-amarelo">
                  <IconeEmail />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold tracking-wider text-white/45 uppercase">E-mail</span>
                  <span className="font-medium break-all">{CONTATO.email}</span>
                </span>
              </a>
            </li>

            <li>
              <a
                href={mapaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 text-white/75 transition-colors hover:text-white"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-ambar/25 bg-ambar/10 text-ambar transition-colors group-hover:border-amarelo/50 group-hover:bg-amarelo/15 group-hover:text-amarelo">
                  <IconeLocal />
                </span>
                <span>
                  <span className="block text-[11px] font-bold tracking-wider text-white/45 uppercase">Endereço</span>
                  <span className="leading-snug font-medium">{EMPRESA.endereco}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Barra institucional inferior */}
      <div className="border-t border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-center text-xs text-white/55 md:flex-row md:text-left">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 md:justify-start">
            <span className="inline-flex items-center gap-1.5 font-medium text-white/80">
              <span className="text-ambar">
                <IconeEmpresa />
              </span>
              {EMPRESA.razaoSocial}
            </span>
            <span aria-hidden="true" className="hidden text-white/25 sm:inline">
              |
            </span>
            <span>CNPJ: {EMPRESA.cnpj}</span>
          </div>

          <p className="text-white/45">© {new Date().getFullYear()} VJM Peças. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
