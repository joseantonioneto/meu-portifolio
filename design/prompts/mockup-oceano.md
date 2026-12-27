# Prompts dos mockups: tema oceano

> **Método antigo.** Pedir a página inteira só por texto gerou um visual genérico
> no teste com o tema espaço. Se for usar o oceano, siga o modelo de
> `mockup-espaco.md` (conceito + wireframe, uma tela por vez).

Referência: `design/referencias/oceano-raios-de-luz.jpg`

Como usar: no Nano Banana ou no GPT Image, **anexe a imagem de referência** (e, se
quiser que a foto saia parecida, `public/neto.png`), cole o **prompt base** e
acrescente **uma** das variações no fim. Salve cada resultado em
`design/mockups/` como `v1.png`, `v2.png`...

---

## Prompt base

```
Use a imagem anexada SOMENTE como referência de identidade visual: a paleta
(azul-abismo quase preto, azul elétrico no feixe de luz, turquesa da areia,
reflexos brancos, um toque quente dos corais), a luz volumétrica vindo de cima,
as partículas na água e a sensação de profundidade. Não copie a cena; aplique
esse estilo numa interface.

Crie o design de uma página única de portfólio pessoal de um desenvolvedor,
versão desktop, 1440px de largura, mostrada inteira de cima a baixo, com visual
moderno e sofisticado, texto sempre legível e com alto contraste.

Estrutura e textos (mantenha os títulos exatamente assim, em português):

1. Barra de navegação fixa: logo "A N" à esquerda; links "Sobre",
   "Tecnologias", "Projetos", "Acadêmico", "Contato"; ícones do GitHub e do
   LinkedIn à direita.

2. Hero: foto de perfil redonda; título "Antônio Neto"; subtítulo "Olá! Sou
   Desenvolvedor de Software Fullstack e Pesquisador focado em transformar
   problemas complexos em soluções de software eficientes."; dois botões:
   "GitHub" e "LinkedIn".

3. "Sobre Mim": parágrafo curto destacando "Desenvolvedor Fullstack na MDR
   Advocacia", "Pesquisador convidado no Programa Eficiência", "GESID" e
   "PROEIDI".

4. "Tecnologias": 6 grupos com ícones das tecnologias:
   Linguagens & Frameworks (Java, Python, Go, PHP, Laravel);
   Front-End (JavaScript, React, Next.js, Vue);
   Banco de Dados (MySQL, PostgreSQL);
   DevOps & CI/CD (Docker, Jenkins);
   Automação de Testes (Selenium);
   Monitoramento & Ferramentas (Grafana, Prometheus, Git).

5. "Projetos em Destaque": 4 cards, cada um com título, uma linha de descrição,
   tags e um link:
   "OneRequest (MDR Advocacia)" – tags Web Scraping, Dashboard, API, Python;
   "OneSid (MDR Advocacia)" – tags Web Scraping, Monitoramento, React, Python;
   "Site Institucional (MDR Advocacia)" – tags Frontend, Institucional, PHP;
   "Portal Interno (MDR Advocacia)" – tags JS, Frontend, Portal.

6. "Atuação Acadêmica e Voluntariado": 2 cards:
   "Pesquisa (GESID)" com uma lista de 4 links;
   "Voluntariado (PROEIDI)" com 1 link.

7. "Vamos Conversar": formulário com os campos "Seu Nome", "Seu Email",
   "Mensagem" e o botão "Enviar Mensagem".

8. Rodapé: "© 2026 Antônio Neto" e "Natal-RN, Brasil".

Textos longos podem aparecer encurtados ou como linhas de texto de exemplo; os
títulos das seções e o nome devem estar corretos.
```

---

## Variações (use uma por geração)

**A: o mergulho**
```
Conceito: rolar a página é mergulhar. O hero fica perto da superfície, com o
feixe de luz forte entrando de cima; cada seção fica mais funda e mais escura;
o contato e o rodapé ficam no fundo do mar, com o brilho turquesa da areia.
```

**B: vidro submerso**
```
Conceito: os cards são painéis de vidro fosco submersos, com bordas finas
iluminadas em azul elétrico e reflexos de luz (cáusticas) passando por cima.
Fundo escuro e contínuo, com partículas suspensas.
```

**C: um único raio de luz**
```
Conceito: minimalista. Quase tudo em azul-abismo muito escuro; um único raio
de luz atravessa a página na diagonal e ilumina os títulos e os pontos de
destaque. Muito espaço vazio, tipografia grande e elegante.
```

Depois de ter as versões, dá para misturar: "use o fundo da v1 com os cards da v2".

---

## Depois de escolher a versão final

Salve a escolhida como `design/mockups/APROVADO.png` e gere mais duas imagens com
ela anexada:

**Versão mobile**
```
Recrie exatamente este design na versão mobile, 390px de largura, página
inteira, com a mesma identidade visual, uma coluna e menu hambúrguer.
```
Salve como `design/mockups/APROVADO-mobile.png`.

**Fundo sem interface**
```
Gere apenas o fundo deste design, sem nenhum texto, card, botão ou elemento de
interface: só a atmosfera, a luz e as texturas. Formato vertical, 1440x4000px.
```
Salve em `design/assets/fundo.png`.
