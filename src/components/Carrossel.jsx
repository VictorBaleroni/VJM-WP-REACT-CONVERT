import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'
import { produtos } from '../produtos.js'

const PASSO = 180 // pixels por rolagem automática
const INTERVALO = 1000 // ms entre cada rolagem
const LIMITE_ARRASTE = 5 // px para diferenciar clique de arraste

// Carrossel "Encontre a peça que procura": rola sozinho, pausa com o mouse/dedo e pode ser arrastado.
export default function Carrossel() {
  const trilho = useRef(null)
  const navegar = useNavigate()

  useEffect(() => {
    const el = trilho.current
    let timer
    let apertado = false
    let arrastou = false
    let inicioX = 0
    let inicioScroll = 0

    const rolar = () => {
      const fim = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1
      el.scrollTo({ left: fim ? 0 : el.scrollLeft + PASSO, behavior: 'smooth' })
    }
    const iniciar = () => {
      parar()
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(rolar, INTERVALO)
    }
    const parar = () => clearInterval(timer)

    const aoApertar = (e) => {
      apertado = true
      arrastou = false
      el.classList.add('arrastando')
      inicioX = e.pageX - el.offsetLeft
      inicioScroll = el.scrollLeft
      parar()
    }
    const aoMover = (e) => {
      if (!apertado) return
      e.preventDefault()
      const deslocamento = (e.pageX - el.offsetLeft - inicioX) * 2
      if (Math.abs(deslocamento) > LIMITE_ARRASTE) arrastou = true
      el.scrollLeft = inicioScroll - deslocamento
    }
    const aoSoltar = () => {
      apertado = false
      el.classList.remove('arrastando')
      iniciar()
    }
    const aoSair = () => {
      apertado = false
      el.classList.remove('arrastando')
      iniciar()
    }
    // depois de arrastar, não deixa o clique abrir o link
    const aoClicar = (e) => {
      if (arrastou) {
        e.preventDefault()
        e.stopPropagation()
        arrastou = false
      }
    }

    const eventos = [
      ['mousedown', aoApertar],
      ['mousemove', aoMover],
      ['mouseup', aoSoltar],
      ['mouseenter', parar],
      ['mouseleave', aoSair],
      ['touchstart', () => { arrastou = false; parar() }],
      ['touchmove', () => { arrastou = true }],
      ['touchend', iniciar],
      ['click', aoClicar],
      ['dragstart', (e) => e.preventDefault()],
    ]
    eventos.forEach(([n, fn]) => el.addEventListener(n, fn, { capture: n === 'click' }))
    iniciar()

    return () => {
      parar()
      eventos.forEach(([n, fn]) => el.removeEventListener(n, fn, { capture: n === 'click' }))
    }
  }, [])

  return (
    <section className="bg-grafite pt-16 pb-10">
      <h2 className="mb-10 px-4 text-center font-display text-4xl text-white sm:text-5xl">ENCONTRE A PEÇA QUE PROCURA</h2>
      <div className="w-full overflow-hidden bg-amarelo p-0.5">
        <div
          ref={trilho}
          className="flex cursor-grab gap-5 overflow-x-auto scroll-smooth px-5 py-[5px] select-none [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&.arrastando]:cursor-grabbing [&.arrastando]:scroll-auto"
        >
          {produtos.map((p) => (
            <a
              key={p.slug}
              href={`/${p.slug}`}
              onClick={(e) => {
                e.preventDefault()
                navegar(`/${p.slug}`)
              }}
              draggable="false"
              className="flex w-[180px] shrink-0 flex-col justify-between rounded-md border-2 border-[#dcdcdc] bg-white p-[5px] text-center text-grafite transition-transform duration-200 hover:-translate-y-1 hover:border-ambar"
            >
              <img src={p.imagem} alt={p.nome} draggable="false" decoding="async" className="pointer-events-none w-full rounded-lg" />
              <p>{p.nome}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
