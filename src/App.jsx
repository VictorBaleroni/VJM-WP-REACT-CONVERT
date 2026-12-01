import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Categoria from './pages/Categoria.jsx'
import Inicio from './pages/Inicio.jsx'
import Produtos from './pages/Produtos.jsx'

// leva à seção do endereço (/#contato) ou ao topo quando muda de página
function Rolagem() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const alvo = hash && document.getElementById(hash.slice(1))
    if (alvo) alvo.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
    // a busca (?busca=) não entra aqui para não rolar a tela enquanto se digita
  }, [pathname, hash, hash ? key : ''])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <Rolagem />
      <div className="font-sans text-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/produtos" element={<Produtos />} />
            <Route path="/:slug" element={<Categoria />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
