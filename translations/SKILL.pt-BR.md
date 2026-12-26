---
name: juice-it
description: "Use quando um jogo, uma interação web ou uma animação em código funciona, mas parece sem vida, ou quando o usuário pede juice, polimento, game feel, impacto ou uma resposta mais satisfatória. Adiciona resposta em camadas sem mudar regras nem funções."
---

# Juice it

Juice é o máximo de resposta para o mínimo de ação. Regras, funções e textos ficam como estão; só a resposta cresce.

## Passos

1. **Liste os eventos.** Uma linha para cada coisa que o usuário faz ou a tela mostra: apertar, bater, pousar, concluir, falhar, entrar, sair. Marque a frequência. Pronto quando toda entrada e colisão do código estiver na lista.
2. **Distribua as técnicas.** Escolha do menu para cada evento. Quanto mais frequente, menor a resposta; guarde a maior para momentos únicos. Pronto quando todo evento responder na hora e não houver dois iguais.
3. **Um interruptor por camada.** Use um objeto `JUICE` com um booleano por técnica e um interruptor geral. Comece pelo barato (cor, suavização, som) e depois partículas, tremor e pausa.
4. **Compare.** Rode com tudo desligado e com tudo ligado; depois, camada por camada. Apague a camada de que ninguém sente falta.
5. **Cumpra o mínimo** (última seção), item por item.

## Menu

Os valores são pontos de partida para 60 fps e uma tela de cerca de 800 px de largura. Ajuste à sua.

| Técnica | Como | Comece com |
| --- | --- | --- |
| Cor | Separe protagonista, alvo e perigo antes de qualquer efeito | 1 / role |
| Entrada suavizada | Mova, gire e escale ao mesmo tempo, passe do ponto e volte; atraso aleatório por objeto | 0.7s, back out, delay 0–0.5s |
| Seguir suavemente | Percorra 10% da distância restante a cada quadro; não precisa de motor de animação | rate 0.1 |
| Achatar e esticar | Estique na direção da velocidade e achate no impacto | 1.3 × 0.8, clamp 0.85–1.35 |
| Balanço | Termine cada batida com uma mola amortecida | spring k 0.25, c 0.1 |
| Clarão de impacto | O que foi atingido fica branco e volta à cor | 0.1–0.35s |
| Reação em cadeia | Uma batida faz todos os objetos parecidos tremerem; primeiro x, depois y com 0,05 s de atraso | scale 1.2, 0.05s in, 0.6s elastic out |
| Ambiente elástico | Paredes, linhas e recipientes se curvam ao toque | spring k 0.25, c 0.15 |
| Som | Segundo a palestra, o melhor custo-benefício. Um som por evento; sequências sobem a escala e zeram após 1 s | pentatonic, max 12 notes |
| Partículas | Lance pedacinhos na direção oposta ao impacto; confete para boas notícias | 5 / hit, 0.3–0.6s; confetti 20 |
| Uma saída de verdade | O que some é empurrado, gira, escurece, quebra e cai. Escurecer separa do que ainda está em jogo | 2s, gravity 0.4 / frame² |
| Rastro | Guarde as posições anteriores e desenhe uma linha que vai afinando | 30 frames |
| Tremor de tela | Empurre a visão contra o impacto e deixe uma mola trazê-la de volta | velocity × 0.5, spring k 0.1, c 0.1 |
| Olhos | Adicione olhos que olham para o que importa e piscam; a boca reage à distância | blink 0.1s every 2–3s |
| Pausa no impacto | O tempo quase para na batida. Está no código-fonte, não na palestra | 0.05s; big hit 0.1s |

## Três contextos

**Jogos**: o menu inteiro vale. As colisões mantêm a forma original; achatar, tremer e balançar mudam só o que é desenhado. Aplique a pausa na escala de tempo para que as partículas também parem.

**Web**: aposte em entradas escalonadas, botões que achatam, números que passam do ponto e voltam, vizinhos que se mexem de leve e um grande momento na conclusão. Anime só transform e opacity. Responda no pointerdown, execute a função na hora e deixe a animação acompanhar. O som começa após um gesto do usuário e pode ser desligado. Deixe o tremor da página inteira e a pausa para jogos; em erro de formulário, sacuda só aquele campo.

**Animação e vídeo em código**: não há entrada, então responda às batidas: um pouso, uma palavra surgindo, um corte. Calcule cada quadro só a partir de `t` e fixe a semente aleatória para que todo render saia igual. Troque molas por `exp(-7t)*sin(70t)`. Faça a pausa remapeando a linha do tempo. Alinhe o som ao quadro do impacto.

## Funções auxiliares

Sem dependências. `f` é quantos passos de 1/60 s cabem neste quadro, então em 120 Hz a sensação é a mesma. Se o projeto já tem motor de animação, use-o e leve só os valores.

```js
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease={
  quad:t=>1-(1-t)**2,
  back:t=>1+2.70158*(t-1)**3+1.70158*(t-1)**2,
  elastic:t=>t<=0?0:t>=1?1:2**(-10*t)*Math.sin((t-.075)*2*Math.PI/.3)+1
};
const prog=(age,delay,dur)=>clamp((age-delay)/dur,0,1);           // ease.back(prog(t, delay, .7))
const follow=(x,target,rate,f)=>target+(x-target)*(1-rate)**f;
const spring=(s,k,c,f)=>{s.v+=(-k*s.x-c*s.v)*f;s.x+=s.v*f};       // s={x:0,v:0}; on impact: s.v+=power
const jelly=age=>age<0?0:age<.05?.2*age/.05:.2*(1-ease.elastic(clamp((age-.05)/.6,0,1))); // scale=1+jelly(age)
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}; // seeded random
// CSS overshoot: cubic-bezier(.34,1.56,.64,1)
```

## Mínimo

- **Legível**: com tudo ligado, protagonista, alvo e perigo são reconhecidos num relance e o texto continua legível. Se não, corte primeiro partículas e tremor.
- **Nunca mais lento**: dá para agir durante toda resposta, e cliques rápidos não formam fila nem quebram nada.
- **Movimento reduzido**: com `prefers-reduced-motion`, desligue tremor, pausa, clarões e movimentos grandes; mantenha cor, fades e som. Nunca mais de 3 clarões de tela cheia por segundo.
- **Roda no celular**: limite e recicle partículas; confira na velocidade de um celular intermediário.
- **Dá para silenciar**: sem som, nenhuma informação se perde.

Entregue com os interruptores ou um antes e depois para o usuário julgar.
