import Atendimento from '../components/Atendimento.jsx'
import Carrossel from '../components/Carrossel.jsx'
import Catalogo from '../components/Catalogo.jsx'
import Contato from '../components/Contato.jsx'
import Empresa from '../components/Empresa.jsx'
import Hero from '../components/Hero.jsx'
import Perguntas from '../components/Perguntas.jsx'

export default function Inicio() {
  return (
    <>
      <Hero />
      <Carrossel />
      <Catalogo />
      <Empresa />
      <Atendimento />
      <Contato />
      <Perguntas />
    </>
  )
}
