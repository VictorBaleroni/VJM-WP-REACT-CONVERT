import { useEffect, useRef } from 'react'

// Vídeo vertical (9:16) que toca quando aparece na tela e pausa quando sai.
// Começa sem som: os navegadores bloqueiam reprodução automática com áudio.
export default function Video({ arquivo, rotulo, className = 'max-w-[300px]' }) {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    video.muted = true

    // respeita quem desativou animações no sistema
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.intersectionRatio >= 0.5) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.5 },
    )
    observador.observe(video)
    return () => observador.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={arquivo}
      aria-label={rotulo}
      controls
      muted
      loop
      playsInline
      preload="metadata"
      className={`mx-auto aspect-[9/16] w-full rounded-lg bg-black object-cover shadow-lg ${className}`}
    />
  )
}
