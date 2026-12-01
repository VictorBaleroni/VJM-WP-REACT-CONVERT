// Mostra a foto sem a faixa de baixo, onde fica o símbolo ✦ das imagens geradas.
// A foto é ancorada abaixo da caixa: o que fica escondido equivale a 15% da largura,
// qualquer que seja a altura da imagem. O arquivo original não é alterado.
const formatos = {
  // [proporção da caixa, quanto a foto desce em relação à altura da caixa]
  cartao: ['aspect-[5/3]', 'bottom-[-25%]'],
  galeria: ['aspect-video', 'bottom-[-26.7%]'],
}

export default function FotoRecortada({ src, alt, formato, ...props }) {
  const [caixa, posicao] = formatos[formato]

  return (
    <span className={`relative block w-full shrink-0 overflow-hidden ${caixa}`}>
      <img src={src} alt={alt} className={`absolute left-0 w-full ${posicao}`} {...props} />
    </span>
  )
}
