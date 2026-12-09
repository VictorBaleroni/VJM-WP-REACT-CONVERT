export const WHATSAPP_NUMERO = '5544920004340'

export function whatsappUrl(mensagem = 'Olá! Vim pelo site e gostaria de solicitar um orçamento.') {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`
}

export const FOTO_FUNDO = '/img/fachada.jpg'

export const EMPRESA = {
  razaoSocial: 'V. J. M. Comércio de Peças Para Máquinas LTDA',
  cnpj: '06.165.408/0001-08',
  endereco: 'Avenida Ângelo Moreira da Fonseca, 3040 — Zona I-A, Umuarama/PR',
}

export const CONTATO = {
  whatsapp: '(44) 92000-4340',
  telefone: '(44) 3639-0090',
  telefoneUrl: 'tel:+554436390090',
  email: 'vjmvendas@hotmail.com',
  endereco: 'Av. Ângelo Moreira da Fonseca, 3040 - Zona I-A, Umuarama - PR, 87503-030',
  mercadoLivre: 'https://lista.mercadolivre.com.br/_CustId_1410880993',
  instagram: 'https://www.instagram.com/vjmpecas/',
  facebook: 'https://www.facebook.com/profile.php?id=61582165454102',
}

export const MAPA_URL = `https://maps.google.com/maps?q=${encodeURIComponent(CONTATO.endereco)}&z=16&output=embed`
