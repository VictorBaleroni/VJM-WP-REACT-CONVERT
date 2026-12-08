import { whatsappUrl } from '../config.js'

export function IconeWhatsApp() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.11.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88zm8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z" />
    </svg>
  )
}

export function BotaoWhatsApp({ children, mensagem, className = '' }) {
  return (
    <a
      href={whatsappUrl(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-[58px] items-center justify-center gap-3 rounded-lg bg-whatsapp px-8 font-bold text-white transition hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_20px_2px_rgb(37_211_102/0.35)] ${className}`}
    >
      <IconeWhatsApp />
      {children}
    </a>
  )
}

export function WhatsAppFlutuante({ mensagem }) {
  return (
    <a
      href={whatsappUrl(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="fixed right-4 bottom-4 z-40 flex size-[60px] items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition hover:scale-110 hover:shadow-[0_0_20px_2px_rgb(37_211_102/0.35)] [&_svg]:size-7"
    >
      <IconeWhatsApp />
    </a>
  )
}

export function Titulo({ sobre, children, claro = false }) {
  return (
    <div className="mb-10 flex flex-col items-center text-center">
      {sobre && <p className="mb-2 text-sm font-bold tracking-[0.15em] text-ambar uppercase">{sobre}</p>}
      <h2 className={`font-display text-4xl sm:text-5xl ${claro ? 'text-grafite' : 'text-white'}`}>{children}</h2>
      <div className="mt-4 h-[3px] w-20 rounded-full bg-ambar" />
    </div>
  )
}
