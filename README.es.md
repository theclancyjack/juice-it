# juice-it

**Haz que tus juegos web, interfaces y animaciones con código se sientan bien, sin cambiar cómo funcionan.**

[English](README.md) · [繁體中文](README.zh-TW.md) · **Español** · [Português](README.pt-BR.md) · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![juice-it](media/hero.gif)

Una skill para agentes con 15 técnicas, un valor inicial para cada una y un proceso que termina comparando con y sin efectos. A la izquierda, sin la técnica; a la derecha, con ella.

**[Demo en vivo](https://theclancyjack.github.io/juice-it/?lang=es)**<br>Tres escenas, un interruptor por efecto y un botón que mantienes pulsado para ver la versión simple.

## Por qué existe

La IA puede crear de una vez un juego o una página que funciona, pero el resultado suele sentirse plano: pulsas, algo cambia y ya está. Esta skill enseña a tu agente a resolver esa parte. Lista cada evento de tu proyecto, elige una respuesta adecuada para cada uno (suavizado, aplastamiento, sonido, partículas, sacudida, incluso un par de ojos) y le pone su propio interruptor para que puedas comparar. No toca reglas, funciones ni textos. Sirve para juegos web, detalles de interfaz como botones, contadores y formularios, y animaciones o vídeos hechos con código. No tiene dependencias e incluye límites de legibilidad, movimiento reducido y rendimiento en móviles.

## Inspirada en esta charla

La idea viene de **[Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg)**, de Martin Jonasson y Petri Purho. En 15 minutos toman un juego de romper ladrillos muy simple y le añaden un pequeño efecto tras otro hasta que cobra vida. Recomendamos mucho verla, aunque nunca hagas juegos.

## Instalación

```bash
npx skills add theclancyjack/juice-it
```

Claude Code:

```bash
claude plugin marketplace add theclancyjack/juice-it
claude plugin install juice-it@juice-it
```

A mano: copia `skills/juice-it` en `~/.claude/skills/`. Para usarla en español, reemplaza su `SKILL.md` por la versión traducida.

## Uso

> Dale más juice a este juego de romper ladrillos.
>
> El botón de añadir al carrito se siente plano. Púlelo.
>
> Esta animación del título necesita más fuerza.

## Las 15 técnicas

<table>
<tr>
<td width="50%" valign="top"><img src="media/color.gif" alt="Color" width="100%"><br><b>Color</b><br>Distingue protagonista, objetivo y peligro antes de añadir efectos</td>
<td width="50%" valign="top"><img src="media/entrance.gif" alt="Entrada suavizada" width="100%"><br><b>Entrada suavizada</b><br>Mueve, gira y escala a la vez, pásate un poco y vuelve; retraso aleatorio por objeto</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/follow.gif" alt="Seguimiento suave" width="100%"><br><b>Seguimiento suave</b><br>Recorre el 10 % de la distancia restante en cada fotograma; no hace falta un motor de animación</td>
<td width="50%" valign="top"><img src="media/stretch.gif" alt="Aplastar y estirar" width="100%"><br><b>Aplastar y estirar</b><br>Estira en la dirección de la velocidad y aplasta al chocar</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/wobble.gif" alt="Tambaleo" width="100%"><br><b>Tambaleo</b><br>Termina cada golpe con un resorte amortiguado</td>
<td width="50%" valign="top"><img src="media/flash.gif" alt="Destello de impacto" width="100%"><br><b>Destello de impacto</b><br>Lo golpeado se vuelve blanco y recupera su color</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/chain.gif" alt="Reacción en cadena" width="100%"><br><b>Reacción en cadena</b><br>Un golpe hace temblar a todos los objetos similares; primero x, luego y 0,05 s después</td>
<td width="50%" valign="top"><img src="media/elasticwall.gif" alt="Entorno elástico" width="100%"><br><b>Entorno elástico</b><br>Paredes, líneas y contenedores se doblan al tocarlos</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/sound.gif" alt="Sonido" width="100%"><br><b>Sonido</b><br>Según la charla, lo más rentable. Un sonido por evento; las rachas suben la escala y se reinician tras 1 s</td>
<td width="50%" valign="top"><img src="media/particles.gif" alt="Partículas" width="100%"><br><b>Partículas</b><br>Lanza trocitos en dirección contraria al impacto; confeti para las buenas noticias</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/exit.gif" alt="Una salida digna" width="100%"><br><b>Una salida digna</b><br>Lo que desaparece se empuja, gira, se oscurece, se rompe y cae. Oscurecerlo lo separa de lo que sigue en juego</td>
<td width="50%" valign="top"><img src="media/trail.gif" alt="Estela" width="100%"><br><b>Estela</b><br>Recuerda las posiciones anteriores y dibuja una línea que se afina</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/shake.gif" alt="Sacudida de pantalla" width="100%"><br><b>Sacudida de pantalla</b><br>Empuja la vista en contra del impacto y deja que un resorte la devuelva</td>
<td width="50%" valign="top"><img src="media/eyes.gif" alt="Ojos" width="100%"><br><b>Ojos</b><br>Añade ojos que miren lo importante y parpadeen; la boca reacciona a la distancia</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/hitstop.gif" alt="Pausa de impacto" width="100%"><br><b>Pausa de impacto</b><br>El tiempo casi se detiene al golpear. Está en el código fuente, no en la charla</td>
<td width="50%"></td>
</tr>
</table>

**[Leer la skill completa](translations/SKILL.es.md)**

| Web | Animación |
| --- | --- |
| ![Web](media/web.gif) | ![Animación](media/animation.gif) |

## Créditos

Basada en la charla [Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg) de Martin Jonasson y Petri Purho (2012), con valores cotejados con su [código publicado](https://github.com/grapefrukt/juicy-breakout). Es un proyecto independiente, sin relación con los autores. El código, los gráficos y los GIF son nuevos. La guía sobre web, animación y accesibilidad es un añadido nuestro.

Las traducciones se hicieron con IA. Se agradecen correcciones de hablantes nativos.

## Licencia

[MIT](LICENSE) · [NOTICE](NOTICE)
