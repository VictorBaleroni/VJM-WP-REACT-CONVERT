# VJM Peças — site em React + Tailwind CSS

Site da **VJM**, empresa de peças para máquinas pesadas de Umuarama-PR.
É a conversão para React do site [vjmumuarama.com.br](https://vjmumuarama.com.br/).

## Tecnologias

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- Fontes Bebas Neue e DM Sans (via Fontsource, sem depender de CDN)

## Como rodar

É preciso ter o [Node.js](https://nodejs.org/) **22.22 ou mais novo**.

```bash
git clone https://github.com/VictorBaleroni/VJM-WP-REACT-CONVERT.git
cd VJM-WP-REACT-CONVERT
npm install
npm run dev
```

Depois abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

| Comando           | O que faz                                      |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Servidor de desenvolvimento                    |
| `npm run build`   | Gera a versão de produção na pasta `dist/`     |
| `npm run preview` | Abre localmente a versão gerada pelo `build`   |

## Páginas

| Rota        | Conteúdo                                                                 |
| ----------- | ------------------------------------------------------------------------ |
| `/`         | Início: destaque, catálogo, empresa e vídeos, atendimento e contato      |
| `/produtos` | Lista das 20 categorias, com busca                                       |
| `/:slug`    | Página de cada categoria (um único modelo, preenchido pelos dados)       |

## Funcionalidades

- Layout responsivo
- Cabeçalho fixo que encolhe ao rolar a página
- No celular, a busca aparece junto com o menu
- Efeito de entrada ao carregar as páginas (desligado para quem desativa animações)
- Busca por categoria com sugestões, sem diferenciar acentos
- Botões de orçamento que abrem o WhatsApp com a mensagem pronta
- Vídeos verticais que começam a tocar (sem som) quando aparecem na tela
- Galeria de fotos automática, com miniaturas, nas páginas de categoria

## Estrutura

```
public/
  img/                  logo, fachada, ícones, marcas e fotos
  video/                vídeos da empresa
  favicon.png           ícone da aba
src/
  pages/                Inicio, Produtos e Categoria
  components/           Header, Hero, Catalogo, Empresa, Galeria, Footer etc.
  App.jsx               rotas
  config.js             telefone, WhatsApp, e-mail, endereço e redes sociais
  dados.js              textos da página inicial
  produtos.js           lista das 20 categorias
  dados-categorias.json conteúdo das páginas de categoria
  busca.js              filtro usado nas buscas
  index.css             cores e fontes do tema
```

## Onde editar

| Para mudar…                         | Arquivo                      |
| ----------------------------------- | ---------------------------- |
| Telefone, WhatsApp, endereço, redes | `src/config.js`              |
| Textos da página inicial            | `src/dados.js`               |
| Nomes e fotos das categorias        | `src/produtos.js`            |
| Conteúdo de uma categoria           | `src/dados-categorias.json`  |
| Cores e fontes                      | `src/index.css`              |

O componente `src/components/FotoRecortada.jsx` esconde a faixa inferior das fotos
da galeria e dos cartões da página inicial (onde há um símbolo ✦), sem alterar os arquivos.

## Publicação

1. Rode `npm run build`.
2. Envie o conteúdo da pasta `dist/` para a hospedagem.
3. Configure o servidor para entregar o `index.html` em **todas as rotas**. Sem isso,
   abrir ou recarregar um endereço como `/produtos` dá erro 404.

Em uma hospedagem Apache, por exemplo, crie um arquivo `.htaccess` junto do `index.html`:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

O projeto considera que o site fica na raiz do domínio (não em uma subpasta).
