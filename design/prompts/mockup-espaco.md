# Prompts dos mockups: tema espaço

**Conceito:** `design/referencias/espaco-galaxia-terra.jpg`
**Layout:** `design/wireframes/hero.png`

O truque do Rodrigo: o gerador recebe **duas imagens**. O conceito diz como a tela
deve parecer; o wireframe cinza diz onde fica cada coisa. Descrever a estrutura
só em texto faz o modelo copiar o site atual e colar uma foto de fundo.

Salve os resultados em `design/mockups/` (`hero-v1.png`, `hero-v2.png`...).

---

## Primeira tela

No Gemini, conversa nova, anexe **as duas imagens** e cole:

```
Anexei duas imagens:
• CONCEITO (a foto do espaço): a identidade visual: cores, luz, texturas, clima.
• LAYOUT (o wireframe cinza): a estrutura exata da tela.

Crie o mockup de alta fidelidade desta tela, a página inicial do portfólio de
um desenvolvedor de software, seguindo fielmente o LAYOUT e absorvendo a
identidade visual do CONCEITO. Imagem horizontal, formato 16:9.

O que cada parte do layout vira:
- pílula no canto superior esquerdo: o logo "A N"
- canto superior direito: "NATAL-RN · BR" em letras pequenas e os ícones do
  GitHub e do LinkedIn
- barra grande à esquerda: o nome "Antônio Neto"
- duas linhas abaixo dela: "Desenvolvedor Fullstack & Pesquisador"
- dois botões: "Ver projetos" e "Contato"
- painel pequeno: título "EM ÓRBITA" e três linhas: "Fullstack · MDR Advocacia",
  "Pesquisa · GESID", "Voluntariado · PROEIDI"
- círculo grande: a galáxia dourada do conceito, como elemento central e
  luminoso da interface
- os 5 pontos na órbita tracejada: "Sobre", "Tecnologias", "Projetos",
  "Acadêmico", "Contato"
- linha do tempo na base: "UFCA", "GESID", "MDR", "AGORA" (o último em destaque)

Direção de arte:
- fundo escuro quase liso, do azul-marinho ao preto, com estrelas bem sutis;
  nada de foto como papel de parede
- linhas finas de 1px, painéis translúcidos com bordas discretas
- um único tom de destaque: o dourado quente do núcleo da galáxia
- tipografia fina e sofisticada; rótulos pequenos em maiúsculas com letras
  espaçadas
- muito espaço vazio; acabamento de interface de ficção científica elegante
```

Ajustes, **na mesma conversa** e um de cada vez:
- "mais minimalista, menos brilho"
- "a galáxia maior, saindo um pouco do círculo"
- "o nome em tipografia mais fina e mais larga"
- "troque o dourado por um azul gelo"

### Histórico

- `hero-v1.jpeg`: seguiu o wireframe, mas a galáxia ficou presa num círculo com
  borda, como foto recortada.
- `hero-v2-vertical.jpeg`: galáxia sem borda e microdetalhes ótimos, mas virou
  vertical, perdeu o painel "EM ÓRBITA" e repetiu "GESID". Serve de base para o
  mobile.
- **Próximo (v3):** na mesma conversa, colar:

```
Ótimo. Agora volte para o formato horizontal 16:9 da primeira versão, com a
mesma composição dela: nome e botões à esquerda, o painel "EM ÓRBITA" embaixo
à esquerda, a galáxia e a órbita à direita, e a linha do tempo na base com
"UFCA", "GESID", "MDR", "AGORA" (sem repetir nenhum). Mantenha a galáxia sem
borda e os microdetalhes desta versão.
```

Se o limite do Gemini acabar de novo: Google AI Studio (mesmo modelo, cota
separada) ou ChatGPT.

---

## As outras seções

Quando a primeira tela estiver aprovada, o Claude cria um wireframe para cada
seção (Sobre, Tecnologias, Projetos, Acadêmico, Contato). Cada uma é gerada numa
conversa nova, anexando **o hero aprovado como conceito** e o wireframe da seção
como layout, com o mesmo formato de prompt acima.
