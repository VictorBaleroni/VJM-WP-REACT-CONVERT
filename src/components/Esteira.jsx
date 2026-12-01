import { useEffect, useRef } from 'react'

// Faixa que rola sozinha em ciclo. Pausa com o mouse ou o dedo em cima e permite arrastar no celular.
// `children` é uma função: recebe `copia` (true na repetição usada para fechar o ciclo).
export default function Esteira({ children, velocidade = 40, invertida = false, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const caixa = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let parada = false
    let posicao = caixa.scrollLeft
    let anterior
    let quadro

    function andar(agora) {
      const passo = anterior ? ((agora - anterior) / 1000) * velocidade : 0
      anterior = agora
      const metade = caixa.scrollWidth / 2
      if (parada) {
        posicao = caixa.scrollLeft
      } else if (metade > 0) {
        posicao = (posicao + (invertida ? -passo : passo) + metade) % metade
        caixa.scrollLeft = posicao
      }
      quadro = requestAnimationFrame(andar)
    }

    const pausar = () => (parada = true)
    const continuar = () => (parada = false)
    const eventos = [
      ['pointerenter', pausar],
      ['pointerleave', continuar],
      ['touchstart', pausar],
      ['touchend', continuar],
      ['focusin', pausar],
      ['focusout', continuar],
    ]
    eventos.forEach(([nome, fn]) => caixa.addEventListener(nome, fn, { passive: true }))
    quadro = requestAnimationFrame(andar)

    return () => {
      cancelAnimationFrame(quadro)
      eventos.forEach(([nome, fn]) => caixa.removeEventListener(nome, fn))
    }
  }, [velocidade, invertida])

  return (
    <div ref={ref} className={`overflow-x-auto [scrollbar-width:none] ${className}`}>
      <div className="flex w-max">
        <ul className="flex gap-5 pr-5">{children(false)}</ul>
        <ul className="flex gap-5 pr-5" aria-hidden="true">
          {children(true)}
        </ul>
      </div>
    </div>
  )
}
