---
name: juice-it
description: "Use when a working game, web interaction or code animation feels flat, or the user asks for juice, polish, game feel, impact or satisfying feedback. Adds layered feedback without changing rules or function. 手感 打擊感 pulir polimento ความมันมือ đã tay 手触り 손맛"
---

# Juice it

Juice is maximum output for minimum input. Rules, function and copy stay as they are; only the response grows.

## Steps

1. **List the events.** One row for everything the user does or the screen shows: press, hit, land, complete, fail, enter, leave. Mark how often each happens. Done when every input and collision handler in the code is on the list.
2. **Assign techniques.** Pick from the menu for each event. The more frequent the event, the smaller the response; save the biggest for once-per-session moments. Done when every event has an immediate response and no two events feel identical.
3. **One switch per layer.** Keep a `JUICE` object with one boolean per technique, plus a master switch. Start with the cheap ones (color, easing, sound), then particles, shake and hit stop.
4. **Compare.** Run once with everything off and once with everything on, then toggle layer by layer. Delete any layer nobody misses.
5. **Pass the floor** (last section), item by item.

## Menu

Values are starting points for 60fps and a view about 800px wide. Scale them to yours.

| Technique | How | Start with |
| --- | --- | --- |
| Color | Separate hero, target and danger before any effect | 1 / role |
| Eased entrance | Move, rotate and scale in together, overshoot, settle; give each object a random delay | 0.7s, back out, delay 0–0.5s |
| Smooth follow | Cover 10% of the remaining distance each frame; no tween engine needed | rate 0.1 |
| Squash and stretch | Stretch along the velocity, squash on impact | 1.3 × 0.8, clamp 0.85–1.35 |
| Wobble | End every hit on a damped spring | spring k 0.25, c 0.1 |
| Hit flash | Turn the thing that was hit white, then fade back | 0.1–0.35s |
| Chain reaction | One hit makes every similar object jiggle; x first, y 0.05s later | scale 1.2, 0.05s in, 0.6s elastic out |
| Springy surroundings | Walls, lines and containers bend when touched | spring k 0.25, c 0.15 |
| Sound | The best value for effort, says the talk. One sound per event; streaks climb the scale and reset after 1s | pentatonic, max 12 notes |
| Particles | Throw small bits away from the impact; confetti for good news | 5 / hit, 0.3–0.6s; confetti 20 |
| A proper exit | Things that vanish get pushed, spun, darkened, broken and dropped. Darkening separates them from what is still alive | 2s, gravity 0.4 / frame² |
| Trail | Remember past positions and draw a tapering line | 30 frames |
| Screen shake | Push the view opposite the impact and let a spring pull it back | velocity × 0.5, spring k 0.1, c 0.1 |
| Eyes | Add eyes that look at what matters and blink; the mouth reacts to distance | blink 0.1s every 2–3s |
| Hit stop | Time almost freezes on impact. Found in the source code, not in the talk | 0.05s; big hit 0.1s |

## Three contexts

**Games**: the whole menu applies. Collisions keep their original shapes; squash, shake and jiggle change only what is drawn. Apply hit stop to the time scale so particles and tweens stop with it.

**Web**: rely on staggered entrances, buttons that squash, numbers that overshoot, neighbors that nudge, and one big moment on completion. Animate only transform and opacity. Respond on pointerdown, run the function immediately, and let the animation catch up. Sound starts after a user gesture and has an off switch. Keep whole-page shake and hit stop in games; for a form error, shake that one field.

**Code animation and video**: there is no input, so respond to beats: a landing, a word appearing, a cut. Compute each frame from time `t` alone and seed the random numbers, so every render matches. Replace springs with `exp(-7t)*sin(70t)`. Do hit stop by remapping the timeline. Align sound to the impact frame.

## Helpers

No dependencies. `f` is the number of 1/60s steps in this frame, so 120Hz screens feel the same. If the project has a tween engine, use it and bring only the values.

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

## Floor

- **Readable**: with everything on, the player, target and danger are obvious at a glance and text stays legible. If not, cut particles and shake first.
- **Never slower**: input still works during every response, and fast repeats do not queue or break.
- **Reduced motion**: under `prefers-reduced-motion`, turn off shake, hit stop, flashes and large movement; keep color, fades and sound. Never flash the full screen more than 3 times a second.
- **Runs on phones**: cap and recycle particles; check at mid-range phone speed.
- **Mutable**: sound can be turned off without losing information.

Deliver with the switches or a before/after so the user can judge.
