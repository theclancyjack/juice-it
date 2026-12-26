---
name: juice-it
description: "Úsala cuando un juego, una interacción web o una animación con código funciona pero se siente plana, o cuando el usuario pide juice, pulido, game feel, impacto o una respuesta más satisfactoria. Añade respuesta por capas sin cambiar reglas ni funciones."
---

# Juice it

Juice es la máxima respuesta con la mínima acción. Las reglas, las funciones y los textos no cambian; solo crece la respuesta.

## Pasos

1. **Lista los eventos.** Una fila por cada cosa que hace el usuario o muestra la pantalla: pulsar, golpear, aterrizar, completar, fallar, entrar, salir. Anota la frecuencia. Listo cuando toda entrada y colisión del código esté en la lista.
2. **Asigna técnicas.** Elige del menú para cada evento. Cuanto más frecuente, menor la respuesta; guarda la mayor para momentos únicos. Listo cuando cada evento responda de inmediato y no haya dos iguales.
3. **Un interruptor por capa.** Usa un objeto `JUICE` con un booleano por técnica y un interruptor general. Empieza por lo barato (color, suavizado, sonido) y sigue con partículas, sacudida y pausa.
4. **Compara.** Ejecuta con todo apagado y con todo encendido; después, capa por capa. Borra la capa que nadie eche de menos.
5. **Cumple los mínimos** (última sección), uno por uno.

## Menú

Los valores son puntos de partida para 60 fps y una vista de unos 800 px de ancho. Ajústalos a la tuya.

| Técnica | Cómo | Empieza con |
| --- | --- | --- |
| Color | Distingue protagonista, objetivo y peligro antes de añadir efectos | 1 / role |
| Entrada suavizada | Mueve, gira y escala a la vez, pásate un poco y vuelve; retraso aleatorio por objeto | 0.7s, back out, delay 0–0.5s |
| Seguimiento suave | Recorre el 10 % de la distancia restante en cada fotograma; no hace falta un motor de animación | rate 0.1 |
| Aplastar y estirar | Estira en la dirección de la velocidad y aplasta al chocar | 1.3 × 0.8, clamp 0.85–1.35 |
| Tambaleo | Termina cada golpe con un resorte amortiguado | spring k 0.25, c 0.1 |
| Destello de impacto | Lo golpeado se vuelve blanco y recupera su color | 0.1–0.35s |
| Reacción en cadena | Un golpe hace temblar a todos los objetos similares; primero x, luego y 0,05 s después | scale 1.2, 0.05s in, 0.6s elastic out |
| Entorno elástico | Paredes, líneas y contenedores se doblan al tocarlos | spring k 0.25, c 0.15 |
| Sonido | Según la charla, lo más rentable. Un sonido por evento; las rachas suben la escala y se reinician tras 1 s | pentatonic, max 12 notes |
| Partículas | Lanza trocitos en dirección contraria al impacto; confeti para las buenas noticias | 5 / hit, 0.3–0.6s; confetti 20 |
| Una salida digna | Lo que desaparece se empuja, gira, se oscurece, se rompe y cae. Oscurecerlo lo separa de lo que sigue en juego | 2s, gravity 0.4 / frame² |
| Estela | Recuerda las posiciones anteriores y dibuja una línea que se afina | 30 frames |
| Sacudida de pantalla | Empuja la vista en contra del impacto y deja que un resorte la devuelva | velocity × 0.5, spring k 0.1, c 0.1 |
| Ojos | Añade ojos que miren lo importante y parpadeen; la boca reacciona a la distancia | blink 0.1s every 2–3s |
| Pausa de impacto | El tiempo casi se detiene al golpear. Está en el código fuente, no en la charla | 0.05s; big hit 0.1s |

## Tres contextos

**Juegos**: vale todo el menú. Las colisiones conservan su forma original; aplastar, sacudir y temblar solo cambian lo que se dibuja. Aplica la pausa a la escala de tiempo para que también se detengan las partículas.

**Web**: apóyate en entradas escalonadas, botones que se aplastan, números que se pasan y vuelven, vecinos que se mueven un poco y un gran momento al completar. Anima solo transform y opacity. Responde en pointerdown, ejecuta la función al instante y deja que la animación la alcance. El sonido empieza tras un gesto del usuario y se puede apagar. Deja la sacudida de página y la pausa para los juegos; en un error de formulario, sacude solo ese campo.

**Animación y vídeo con código**: no hay entrada, así que responde a los tiempos: un aterrizaje, una palabra que aparece, un corte. Calcula cada fotograma solo a partir de `t` y fija la semilla aleatoria para que cada render sea igual. Sustituye los resortes por `exp(-7t)*sin(70t)`. Haz la pausa remapeando la línea de tiempo. Alinea el sonido con el fotograma del impacto.

## Funciones de ayuda

Sin dependencias. `f` es cuántos pasos de 1/60 s abarca este fotograma, así que en 120 Hz se siente igual. Si el proyecto ya tiene motor de animación, úsalo y lleva solo los valores.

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

## Mínimos

- **Legible**: con todo encendido, protagonista, objetivo y peligro se reconocen de un vistazo y el texto se lee. Si no, quita primero partículas y sacudida.
- **Nunca más lento**: se puede seguir actuando durante la respuesta, y pulsar rápido no acumula ni rompe nada.
- **Movimiento reducido**: con `prefers-reduced-motion`, apaga sacudida, pausa, destellos y movimientos grandes; conserva color, fundidos y sonido. Nunca más de 3 destellos de pantalla completa por segundo.
- **Funciona en móviles**: limita y recicla partículas; compruébalo a la velocidad de un móvil de gama media.
- **Se puede silenciar**: sin sonido no se pierde información.

Entrega con los interruptores o un antes y después para que el usuario juzgue.
