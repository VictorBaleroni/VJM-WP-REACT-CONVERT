import { CONTATO } from '../config.js'

export default function Footer() {
  return (
    <footer className="border-t-4 border-amarelo px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
        <img src="/img/logo.png" alt="VJM Peças" loading="lazy" className="w-36" />
        <p className="text-white/70">Aqui você encontra as melhores peças</p>
        <p className="text-sm text-white/70">
          {CONTATO.telefone} · {CONTATO.whatsapp} · {CONTATO.email}
        </p>
        <p className="text-xs text-white/40">© {new Date().getFullYear()} VJM</p>
      </div>
    </footer>
  )
}
