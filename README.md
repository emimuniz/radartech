# Radar Tech

Uma página para aprender um conceito de tecnologia por dia e acompanhar uma curadoria semanal de posts e vídeos, com resumos em português e link para cada fonte original.

**Site público:** https://emimuniz.github.io/radartech/

## O que tem na página

O Radar Tech é dividido em duas abas, e só a aba escolhida aparece na tela.

### Você sabia?

Uma lição de tecnologia por dia, explicada de forma didática:

- Um gancho de curiosidade para começar
- A explicação do conceito, passo a passo
- Um exemplo real do dia a dia
- Um convite para observar o conceito na sua rotina
- Um quiz rápido, com explicação da resposta
- Níveis básico, intermediário e avançado, alternando ao longo dos dias

A lição gira automaticamente pela data a partir de um banco de lições. Dá para revisitar as lições dos dias anteriores, marcar como aprendida, favoritar e acompanhar a sequência de dias aprendendo. Essas marcações ficam salvas apenas no navegador de cada visitante, usando `localStorage`. Nada é enviado para servidor.

### Posts

A curadoria da semana, com posts e vídeos de tecnologia:

- Fontes: LinkedIn, blogs oficiais do Google, YouTube e X
- Resumo em português de cada item, com autor quando houver, tema e link para a fonte
- Filtros por fonte e busca por texto
- Contadores por plataforma
- Vídeos do YouTube podem ser assistidos na própria página ou abertos no YouTube
- Ao clicar em um post, abre um popup com o resumo, com botões para abrir o original, favoritar e marcar como lido ou visto

Nesta edição entraram 26 itens: LinkedIn, blogs oficiais do Google, YouTube e 8 posts do X. Quando alguma fonte não pode ser lida numa semana, a página avisa com honestidade em vez de inventar conteúdo.

## Como rodar localmente

É um site estático, sem etapa de build e sem dependências.

Opção simples: abra o arquivo `index.html` no navegador.

Opção com servidor local, a partir da pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois acesse http://localhost:8000 no navegador.

## Estrutura do projeto

```text
radar-tech/
  index.html                  Estrutura da página e das duas abas
  styles.css                  Visual responsivo, com tema claro e escuro
  app.js                      Lógica das abas, lição do dia, quiz, filtros e busca
  data.js                     Dados: posts da semana e banco de lições
  .github/workflows/pages.yml Publicação automática no GitHub Pages
```

## Como atualizar os dados

Todo o conteúdo fica em `data.js`, no objeto `window.RADAR_TECH_DATA`.

Para trocar a curadoria da semana, edite a lista `posts`. Cada item tem:

- `platform`: `linkedin`, `google`, `youtube` ou `x`
- `title`: título original do post ou vídeo
- `author`: autor, ou `null` quando não houver
- `topic`: tema do item
- `summary`: resumo em português
- `url`: link para a fonte original

Também vale atualizar `weekLabel`, com o rótulo da semana, e `xNote`, com o aviso sobre a leitura do X naquela semana.

Para adicionar uma lição ao banco do "Você sabia?", inclua um novo item na lista `lessons`, seguindo o mesmo formato das existentes: `id`, `level` (`basico`, `intermediario` ou `avancado`), `category`, `title`, `hook`, `explanation` (lista de parágrafos), `example`, `observe`, `quiz` (com `question`, `options`, `answerIndex` e `explanation`) e, se quiser, `sourceTitle` e `sourceUrl` para leitura complementar.

A lição do dia é escolhida pela data: a primeira lição da lista aparece na data de `lessonAnchorDate`, e as seguintes giram um dia de cada vez, recomeçando ao fim da lista.

Depois de editar, faça commit e push na branch `main`. O GitHub Actions publica a nova versão automaticamente.

## Publicação

A publicação usa o GitHub Pages com as ações oficiais `actions/configure-pages`, `actions/upload-pages-artifact` e `actions/deploy-pages`, configuradas em `.github/workflows/pages.yml`. O fluxo roda a cada push na `main` e também pode ser acionado manualmente na aba Actions do repositório.

## Crédito

Criado por [Emillyn Muniz](https://github.com/emimuniz).
