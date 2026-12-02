import { FOTO_FUNDO } from '../config.js'
import { BotaoWhatsApp } from './ui.jsx'

const destaques = [
  '+16 mil itens no catálogo',
  'Envio para todo o Brasil',
  'Atendimento direto via WhatsApp',
]

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[min(calc(100svh-93px-140px),500px)] items-center justify-center overflow-hidden bg-[#22211f] px-4 py-10"
    >
      <img src={FOTO_FUNDO} alt="" className="absolute inset-0 size-full object-cover motion-safe:animate-aproximar" />
      <div className="absolute inset-0 bg-[#1e1d1b]/90" />

      {/* grade decorativa */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(232_160_40/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(232_160_40/0.05)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative flex max-w-5xl flex-col items-center text-center">
        <p className="text-sm font-bold tracking-[0.15em] text-ambar uppercase motion-safe:animate-surgir">
          <span className="text-[#e53935]">VJM</span> Peças para máquinas pesadas
        </p>

        <h1 style={{ animationDelay: '150ms' }} className="mt-7 motion-safe:animate-surgir font-display text-[40px] leading-[1.1] text-[#f5f5f4] sm:text-[59px]">
          Encontre a peça certa sem perder tempo
        </h1>

        <div style={{ animationDelay: '450ms' }} className="mt-6 h-[3px] w-[120px] rounded-full bg-ambar motion-safe:animate-riscar" />

        <p style={{ animationDelay: '500ms' }} className="mt-8 max-w-[640px] motion-safe:animate-surgir text-lg leading-normal text-white/70 sm:text-xl">
          Mais de 16 mil itens para máquinas pesadas com envio para todo o Brasil.
        </p>

        <div style={{ animationDelay: '650ms' }} className="mt-8 motion-safe:animate-surgir">
          <BotaoWhatsApp>Solicitar Orçamento</BotaoWhatsApp>
        </div>

        <ul style={{ animationDelay: '800ms' }} className="mt-8 motion-safe:animate-surgir flex flex-wrap justify-center gap-x-7 gap-y-2 text-[13px] font-semibold">
          {destaques.map((texto) => (
            <li key={texto} className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-ambar" />
              {texto}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
