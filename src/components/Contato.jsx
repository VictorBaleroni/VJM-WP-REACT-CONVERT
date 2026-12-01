import { CONTATO, MAPA_URL, whatsappUrl } from '../config.js'
import { horarios } from '../dados.js'
import { Titulo } from './ui.jsx'

const canais = [
  { nome: 'WhatsApp', valor: CONTATO.whatsapp, url: whatsappUrl() },
  { nome: 'Telefone', valor: CONTATO.telefone, url: CONTATO.telefoneUrl },
  { nome: 'E-mail', valor: CONTATO.email, url: `mailto:${CONTATO.email}` },
  { nome: 'Mercado Livre', valor: 'Nossa loja', url: CONTATO.mercadoLivre },
  { nome: 'Instagram', valor: '@vjmpecas', url: CONTATO.instagram },
  { nome: 'Facebook', valor: 'Nossa página', url: CONTATO.facebook },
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
                className="block rounded-lg border border-white/10 bg-white/5 p-5 transition hover:border-ambar"
              >
                <span className="block text-xs font-bold tracking-widest text-ambar uppercase">{c.nome}</span>
                <span className="mt-1 block font-semibold break-words">{c.valor}</span>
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
