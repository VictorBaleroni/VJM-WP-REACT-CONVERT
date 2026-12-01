import { useEffect, useState } from 'react'
import FotoRecortada from './FotoRecortada.jsx'

// Fotos que passam sozinhas a cada 3 segundos, com miniaturas.
export default function Galeria({ fotos, nome }) {
  const [atual, setAtual] = useState(0)

  useEffect(() => {
    const espera = setTimeout(() => setAtual((atual + 1) % fotos.length), 3000)
    return () => clearTimeout(espera)
  }, [atual, fotos.length])

  return (
    <div className="min-w-0">
      <div className="overflow-hidden rounded-md">
        <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${atual * 100}%)` }}>
          {fotos.map((foto, i) => (
            <FotoRecortada key={foto} formato="galeria" src={foto} alt={`${nome}, foto ${i + 1}`} />
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3">
        {fotos.map((foto, i) => (
          <button
            key={foto}
            type="button"
            onClick={() => setAtual(i)}
            aria-label={`Ver foto ${i + 1}`}
            aria-current={i === atual}
            className={`cursor-pointer overflow-hidden rounded border-2 ${i === atual ? 'border-ambar' : 'border-transparent opacity-50 hover:opacity-100'}`}
          >
            <FotoRecortada formato="galeria" src={foto} alt="" />
          </button>
        ))}
      </div>
    </div>
  )
}
