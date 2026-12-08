import { CONTATO, MAPA_URL, whatsappUrl } from '../config.js'
import { horarios } from '../dados.js'
import { IconeWhatsApp, Titulo } from './ui.jsx'

// Ícones simples (traço) para cada canal; o do WhatsApp e o do Facebook são preenchidos.
const traco = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
const Svg = ({ children, ...props }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0" {...props}>
    {children}
  </svg>
)
const icones = {
  WhatsApp: () => (
    <span className="[&_svg]:size-7">
      <IconeWhatsApp />
    </span>
  ),
  Telefone: () => (
    <Svg {...traco}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </Svg>
  ),
  'E-mail': () => (
    <Svg {...traco}>
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
      <path d="m22 6-10 7L2 6" />
    </Svg>
  ),
  'Mercado Livre': () => (
    <Svg {...traco}>
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </Svg>
  ),
  Instagram: () => (
    <Svg {...traco}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </Svg>
  ),
  Facebook: () => (
    <Svg fill="currentColor">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
    </Svg>
  ),
}

const canais = [
  { nome: 'WhatsApp', valor: CONTATO.whatsapp, url: whatsappUrl(), cor: 'bg-[#1ebe5a] text-white hover:shadow-[0_0_20px_2px_rgb(37_211_102/0.35)]' },
  { nome: 'Telefone', valor: CONTATO.telefone, url: CONTATO.telefoneUrl, cor: 'bg-[#2f6fb5] text-white' },
  { nome: 'E-mail', valor: CONTATO.email, url: `mailto:${CONTATO.email}`, cor: 'bg-[#c0392b] text-white' },
  { nome: 'Mercado Livre', valor: 'Nossa loja', url: CONTATO.mercadoLivre, cor: 'bg-[#ffe600] text-grafite' },
  { nome: 'Instagram', valor: '@vjmpecas', url: CONTATO.instagram, cor: 'bg-gradient-to-br from-[#8a3ab9] via-[#cd486b] to-[#e8a028] text-white' },
  { nome: 'Facebook', valor: 'Nossa página', url: CONTATO.facebook, cor: 'bg-[#1877f2] text-white' },
]

export default function Contato() {
  return (
    <section id="contato" className="scroll-mt-20 bg-[#1a1a1a] px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <Titulo>Contatos</Titulo>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {canais.map((c) => (
            <li key={c.nome}>
              <a
                href={c.url}
                target={c.url.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={`flex items-center gap-4 rounded-lg p-5 shadow-md transition hover:-translate-y-1 hover:brightness-110 ${c.cor}`}
              >
                {icones[c.nome]()}
                <span className="min-w-0">
                  <span className="block text-xs font-bold tracking-widest uppercase opacity-80">{c.nome}</span>
                  <span className="mt-1 block font-semibold break-words">{c.valor}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 mb-6 font-display text-3xl">Onde nos encontrar</h3>
        <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
          <iframe
            src={MAPA_URL}
            title="Mapa com a localização da VJM"
            loading="lazy"
            className="h-80 w-full rounded-lg border-0"
          />
          <div className="rounded-lg border border-white/10 bg-white/5 p-6">
            <p className="text-white/70">{CONTATO.endereco}</p>
            <h4 className="mt-6 mb-3 font-bold text-ambar">Horário de atendimento</h4>
            <dl>
              {horarios.map(([dia, hora]) => (
                <div key={dia} className="flex justify-between gap-4 border-b border-white/10 py-2">
                  <dt>{dia}</dt>
                  <dd className="font-semibold">{hora}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
