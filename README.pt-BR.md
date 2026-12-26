# juice-it

**Deixe jogos web, interfaces e animações em código gostosos de usar, sem mudar como funcionam.**

[English](README.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · **Português** · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![juice-it](media/hero.gif)

Uma skill para agentes com 15 técnicas, um valor inicial para cada uma e um processo que termina comparando com e sem efeitos. À esquerda, sem a técnica; à direita, com ela.

**[Demo ao vivo](https://theclancyjack.github.io/juice-it/?lang=pt-BR)**<br>Três cenas, um interruptor para cada efeito e um botão que você segura para ver a versão simples.

## Por que existe

A IA consegue criar de uma vez um jogo ou uma página que funciona, mas o resultado costuma parecer sem vida: você aperta, algo muda e pronto. Esta skill ensina seu agente a cuidar dessa parte. Ela lista cada evento do projeto, escolhe uma resposta adequada para cada um (suavização, achatamento, som, partículas, tremor, até um par de olhos) e coloca cada resposta atrás de um interruptor para você comparar. Regras, funções e textos não mudam. Serve para jogos web, detalhes de interface como botões, contadores e formulários, e animações ou vídeos feitos com código. Não tem dependências e já traz limites de legibilidade, movimento reduzido e desempenho no celular.

## Inspirada nesta palestra

A ideia vem de **[Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg)**, de Martin Jonasson e Petri Purho. Em 15 minutos, eles pegam um jogo simples de quebrar blocos e acrescentam um pequeno efeito por vez até ele ganhar vida. Recomendamos muito assistir, mesmo que você nunca faça jogos.

## Instalação

```bash
npx skills add theclancyjack/juice-it
```

Claude Code:

```bash
claude plugin marketplace add theclancyjack/juice-it
claude plugin install juice-it@juice-it
```

Manualmente: copie `skills/juice-it` para `~/.claude/skills/`. Para usar em português, troque o `SKILL.md` pela versão traduzida.

## Como usar

> Coloque mais juice neste jogo de quebrar blocos.
>
> O botão de adicionar ao carrinho está sem graça. Dê um polimento.
>
> Esta animação de título precisa de mais impacto.

## As 15 técnicas

<table>
<tr>
<td width="50%" valign="top"><img src="media/color.gif" alt="Cor" width="100%"><br><b>Cor</b><br>Separe protagonista, alvo e perigo antes de qualquer efeito</td>
<td width="50%" valign="top"><img src="media/entrance.gif" alt="Entrada suavizada" width="100%"><br><b>Entrada suavizada</b><br>Mova, gire e escale ao mesmo tempo, passe do ponto e volte; atraso aleatório por objeto</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/follow.gif" alt="Seguir suavemente" width="100%"><br><b>Seguir suavemente</b><br>Percorra 10% da distância restante a cada quadro; não precisa de motor de animação</td>
<td width="50%" valign="top"><img src="media/stretch.gif" alt="Achatar e esticar" width="100%"><br><b>Achatar e esticar</b><br>Estique na direção da velocidade e achate no impacto</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/wobble.gif" alt="Balanço" width="100%"><br><b>Balanço</b><br>Termine cada batida com uma mola amortecida</td>
<td width="50%" valign="top"><img src="media/flash.gif" alt="Clarão de impacto" width="100%"><br><b>Clarão de impacto</b><br>O que foi atingido fica branco e volta à cor</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/chain.gif" alt="Reação em cadeia" width="100%"><br><b>Reação em cadeia</b><br>Uma batida faz todos os objetos parecidos tremerem; primeiro x, depois y com 0,05 s de atraso</td>
<td width="50%" valign="top"><img src="media/elasticwall.gif" alt="Ambiente elástico" width="100%"><br><b>Ambiente elástico</b><br>Paredes, linhas e recipientes se curvam ao toque</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/sound.gif" alt="Som" width="100%"><br><b>Som</b><br>Segundo a palestra, o melhor custo-benefício. Um som por evento; sequências sobem a escala e zeram após 1 s</td>
<td width="50%" valign="top"><img src="media/particles.gif" alt="Partículas" width="100%"><br><b>Partículas</b><br>Lance pedacinhos na direção oposta ao impacto; confete para boas notícias</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/exit.gif" alt="Uma saída de verdade" width="100%"><br><b>Uma saída de verdade</b><br>O que some é empurrado, gira, escurece, quebra e cai. Escurecer separa do que ainda está em jogo</td>
<td width="50%" valign="top"><img src="media/trail.gif" alt="Rastro" width="100%"><br><b>Rastro</b><br>Guarde as posições anteriores e desenhe uma linha que vai afinando</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/shake.gif" alt="Tremor de tela" width="100%"><br><b>Tremor de tela</b><br>Empurre a visão contra o impacto e deixe uma mola trazê-la de volta</td>
<td width="50%" valign="top"><img src="media/eyes.gif" alt="Olhos" width="100%"><br><b>Olhos</b><br>Adicione olhos que olham para o que importa e piscam; a boca reage à distância</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/hitstop.gif" alt="Pausa no impacto" width="100%"><br><b>Pausa no impacto</b><br>O tempo quase para na batida. Está no código-fonte, não na palestra</td>
<td width="50%"></td>
</tr>
</table>

**[Ler a skill completa](translations/SKILL.pt-BR.md)**

| Web | Animação |
| --- | --- |
| ![Web](media/web.gif) | ![Animação](media/animation.gif) |

## Créditos

Baseada na palestra [Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg), de Martin Jonasson e Petri Purho (2012), com valores conferidos no [código publicado](https://github.com/grapefrukt/juicy-breakout) por eles. É um projeto independente, sem vínculo com os autores. O código, a arte e os GIFs são novos. As orientações de web, animação e acessibilidade são acréscimos nossos.

As traduções foram feitas com IA. Correções de falantes nativos são bem-vindas.

## Licença

[MIT](LICENSE) · [NOTICE](NOTICE)
