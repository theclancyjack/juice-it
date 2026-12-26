# juice-it

**Make web games, interfaces and code animations feel good, without changing how they work.**

**English** · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![juice-it](media/hero.gif)

An agent skill with 15 techniques, a starting value for each, and a workflow that ends in an on/off comparison. Left is without, right is with.

**[Live demo](https://theclancyjack.github.io/juice-it/?lang=en)**<br>Three scenes, a switch for every effect, and a button you hold to see the plain version.

## Why it exists

AI can build a working game or page in one go, but the result often feels flat: you press, something changes, and that is all. This skill teaches your agent to fix that part. It lists every event in your project, picks a fitting response for each (easing, squash, sound, particles, shake, even a pair of eyes), and puts each one behind its own switch so you can compare. Rules, functions and copy stay untouched. It works on web games, interface details such as buttons, counters and forms, and animations or videos made with code. It has no dependencies, and it includes limits for readability, reduced motion and phones.

## Inspired by this talk

The idea comes from **[Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg)** by Martin Jonasson and Petri Purho. In 15 minutes they take a plain Breakout game and add one small effect at a time until it feels alive. We highly recommend watching it, even if you never make games.

## Install

```bash
npx skills add theclancyjack/juice-it
```

Claude Code:

```bash
claude plugin marketplace add theclancyjack/juice-it
claude plugin install juice-it@juice-it
```

By hand: copy `skills/juice-it` into `~/.claude/skills/`. To use this language, replace its `SKILL.md` with the translated one.

## Use

> Add some juice to this breakout game.
>
> The add-to-cart button feels flat. Polish it.
>
> This title animation needs more punch.

## The 15 techniques

<table>
<tr>
<td width="50%" valign="top"><img src="media/color.gif" alt="Color" width="100%"><br><b>Color</b><br>Separate hero, target and danger before any effect</td>
<td width="50%" valign="top"><img src="media/entrance.gif" alt="Eased entrance" width="100%"><br><b>Eased entrance</b><br>Move, rotate and scale in together, overshoot, settle; give each object a random delay</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/follow.gif" alt="Smooth follow" width="100%"><br><b>Smooth follow</b><br>Cover 10% of the remaining distance each frame; no tween engine needed</td>
<td width="50%" valign="top"><img src="media/stretch.gif" alt="Squash and stretch" width="100%"><br><b>Squash and stretch</b><br>Stretch along the velocity, squash on impact</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/wobble.gif" alt="Wobble" width="100%"><br><b>Wobble</b><br>End every hit on a damped spring</td>
<td width="50%" valign="top"><img src="media/flash.gif" alt="Hit flash" width="100%"><br><b>Hit flash</b><br>Turn the thing that was hit white, then fade back</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/chain.gif" alt="Chain reaction" width="100%"><br><b>Chain reaction</b><br>One hit makes every similar object jiggle; x first, y 0.05s later</td>
<td width="50%" valign="top"><img src="media/elasticwall.gif" alt="Springy surroundings" width="100%"><br><b>Springy surroundings</b><br>Walls, lines and containers bend when touched</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/sound.gif" alt="Sound" width="100%"><br><b>Sound</b><br>The best value for effort, says the talk. One sound per event; streaks climb the scale and reset after 1s</td>
<td width="50%" valign="top"><img src="media/particles.gif" alt="Particles" width="100%"><br><b>Particles</b><br>Throw small bits away from the impact; confetti for good news</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/exit.gif" alt="A proper exit" width="100%"><br><b>A proper exit</b><br>Things that vanish get pushed, spun, darkened, broken and dropped. Darkening separates them from what is still alive</td>
<td width="50%" valign="top"><img src="media/trail.gif" alt="Trail" width="100%"><br><b>Trail</b><br>Remember past positions and draw a tapering line</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/shake.gif" alt="Screen shake" width="100%"><br><b>Screen shake</b><br>Push the view opposite the impact and let a spring pull it back</td>
<td width="50%" valign="top"><img src="media/eyes.gif" alt="Eyes" width="100%"><br><b>Eyes</b><br>Add eyes that look at what matters and blink; the mouth reacts to distance</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/hitstop.gif" alt="Hit stop" width="100%"><br><b>Hit stop</b><br>Time almost freezes on impact. Found in the source code, not in the talk</td>
<td width="50%"></td>
</tr>
</table>

**[Read the full skill](skills/juice-it/SKILL.md)**

| Web | Animation |
| --- | --- |
| ![Web](media/web.gif) | ![Animation](media/animation.gif) |

## Credits

Based on the talk [Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg) by Martin Jonasson and Petri Purho (2012), with values checked against their [published source](https://github.com/grapefrukt/juicy-breakout). This is an independent project, not affiliated with them. The code, artwork and GIFs here are new. The web, animation and accessibility guidance is our addition.

Translations were written with AI. Corrections from native speakers are welcome.

## License

[MIT](LICENSE) · [NOTICE](NOTICE)
