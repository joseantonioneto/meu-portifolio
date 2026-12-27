---
name: design-por-referencia
description: Processo para criar ou modernizar o visual do portfólio partindo de imagens de referência e mockups gerados por IA de imagem (e opcionalmente um vídeo animado), em vez de pedir "um design bonito" direto no código. Use sempre que a tarefa for redesenhar, modernizar, mudar o estilo ou criar uma seção nova do site.
---

# Design por referência

Baseado no processo que o Rodrigo Tadewald mostra neste vídeo:
https://www.instagram.com/p/DfP75YOsDdy/

## A ideia central

Quando uma IA de código recebe "faça um site com design legal", ela cria preso ao
código e entrega algo genérico. A criatividade fica muito maior num gerador de
imagens. Por isso o design nasce **fora do código**, como imagem. O código só entra
depois, para reproduzir fielmente algo que já foi aprovado visualmente.

**Regra para o Claude:** não invente um visual novo do zero. Se não houver mockup
aprovado em `design/mockups/`, a primeira tarefa é ajudar a produzir um (fase 2),
não escrever componentes.

## Estrutura de pastas

```
design/
  referencias/   imagens de inspiração (Pinterest, ilustrações, fotos, arte)
  wireframes/    layouts em cinza feitos pelo Claude (.html + .png)
  prompts/       prompts prontos para colar no gerador de imagens
  mockups/       telas geradas por IA: hero-v1.png ... e APROVADO.png
  video/         animação gerada a partir do mockup aprovado (opcional)
  assets/        recortes para usar no site (fundo sem interface, ilustrações)
```

## Fase 1: referência

- Escolha uma imagem que **não seja** de site ou de interface: ilustração, arte
  conceitual, foto, pôster. É dela que vem a identidade visual (cores, luz,
  textura, clima).
- Salve em `design/referencias/` com um nome que descreva a imagem (`orbita-dourada.jpg`).

## Fase 2: mockup gerado por IA de imagem

Feito pelo Neto num gerador de imagens (Gemini/Nano Banana, GPT Image ou similar).
O gerador recebe **duas imagens**: o **conceito** (a referência) e o **layout** (um
wireframe cinza). O papel do Claude é fazer o wireframe e escrever o prompt.

**O que deu errado no primeiro teste e não deve se repetir:** pedir a página
inteira e descrever a estrutura só em texto. O modelo copiou o layout atual do
site (tudo centralizado, cada seção numa caixa), usou a referência como papel de
parede e embaralhou os textos. Ver `design/mockups/espaco-v1-pagina-inteira.jpeg`.

Regras:
- **Uma tela por vez**, na horizontal (16:9). Primeiro a tela inicial; as outras
  seções vêm depois, usando a tela aprovada como conceito.
- **Wireframe em imagem.** O Claude desenha o layout em SVG dentro de
  `design/wireframes/<tela>.html`, no estilo de caixas cinza claras, sem texto, e
  gera o PNG com o Edge headless:
  `msedge --headless=new --hide-scrollbars --window-size=1600,900 --screenshot=<saida>.png <arquivo>.html`
- **Uma composição, não uma lista de caixas.** O layout deve ter um elemento
  central onde a arte da referência vira parte da interface (ex.: a galáxia no
  centro, com os links da navegação dispostos na órbita). Pouco texto.
- **O prompt mapeia cada parte do wireframe para o conteúdo** ("barra grande: o
  nome", "5 pontos na órbita: os links") e traz uma direção de arte curta:
  fundo escuro quase liso, linhas de 1px, painéis translúcidos, um único tom de
  destaque, rótulos pequenos em maiúsculas espaçadas, muito espaço vazio.
- **Diga "imagem horizontal, 16:9"**: sem isso o Gemini copia o formato da
  referência anexada, que costuma ser vertical (Pinterest).
- Ajustes na mesma conversa, um de cada vez. Salve cada versão (`hero-v1.png`,
  `hero-v2.png`...) e misture conceitos entre elas quando fizer sentido.
- Com a tela final aprovada, peça a **versão mobile** e o **fundo sem a interface**
  (vira asset em `design/assets/`). Salve como `design/mockups/APROVADO.png` e
  `APROVADO-mobile.png`.

Modelo pronto: `design/prompts/mockup-espaco.md`.

## Fase 3: animação (opcional)

- Leve o mockup aprovado para um modelo de imagem para vídeo (Seedance ou
  similar) e peça uma animação curta: como os elementos entram, o que se move no
  fundo, o que acontece no hover.
- Salve em `design/video/`. O vídeo é a **especificação de movimento**, não um
  arquivo para colocar no site.

## Fase 4: implementação (Claude Code)

1. **Estudar o material.** Ler o mockup aprovado e as referências. Se houver vídeo,
   extrair quadros com
   `ffmpeg -i design/video/x.mp4 -vf "fps=2,scale=480:-1,tile=6x4" quadros.jpg`
   e descrever os movimentos (o que anima, duração, easing, ordem).
2. **Tokens primeiro.** Antes de mexer em componentes, definir em `app/globals.css`
   (bloco `@theme` do Tailwind v4): cores, fontes, raios, sombras, brilhos e
   tempos de animação. Os componentes usam só os tokens, nunca cores soltas.
3. **Layout seção por seção.** Reproduzir o mockup em `app/src/components/`,
   uma seção por vez, mantendo os textos e links atuais, a não ser que o Neto peça
   para mudar.
4. **Efeitos, do mais leve ao mais pesado:** CSS (gradientes, blur, máscaras) →
   SVG (linhas, órbitas, ícones) → imagem de `design/assets/` → canvas/WebGL só se
   não houver outro jeito.
5. **Movimento.** Seguir o vídeo. Tudo que anima respeita
   `prefers-reduced-motion` e não causa salto de layout.
6. **Mobile.** Seguir o mockup mobile. Sem ele, adaptar: uma coluna, efeitos de
   fundo mais leves, áreas de toque de pelo menos 44px.
7. **Conferir.** Rodar `npm run dev`, tirar um print da página e comparar lado a
   lado com o mockup. Listar as diferenças, corrigir e repetir. Rodar
   `npm run build` antes de dar como pronto.

## Regras que valem sempre

- O texto precisa ser legível em cima de qualquer fundo (contraste WCAG AA).
- Links com ícone e sem texto precisam de `aria-label`.
- Imagens via `next/image`, com `alt` descritivo.
- Nada de bibliotecas pesadas só para um efeito que CSS resolve.
- A branch `main` publica direto em antonioneto.dev pela Vercel. Trabalhe em
  outra branch e só junte na `main` com o OK do Neto.
