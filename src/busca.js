import { produtos } from './produtos.js'

// ignora acentos e maiúsculas
const normalizar = (texto) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function filtrarProdutos(busca) {
  const termo = normalizar(busca.trim())
  return produtos.filter((p) => normalizar(`${p.nome} ${p.categoria}`).includes(termo))
}
