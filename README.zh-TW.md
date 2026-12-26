# juice-it

**替網頁小遊戲、介面互動和程式動畫加上手感，不動原本的規則與功能。**

[English](README.md) · **繁體中文** · [Español](README.es.md) · [Português](README.pt-BR.md) · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![juice-it](media/hero.gif)

一個給 AI agent 用的 skill：15 種手法，每種都有起始數值，最後用開關前後對照來驗收。左邊是原版，右邊是加上之後。

**[線上試玩](https://theclancyjack.github.io/juice-it/?lang=zh-TW)**<br>三個場景，每種效果都有開關，按住按鈕就能看原版。

## 為什麼做這個

AI 可以一次做出能動的遊戲或網頁，但成品常常很平：按下去，東西變了，就這樣。這個 skill 教你的 agent 補上這一段。它會先列出專案裡的每個事件，替每個事件挑合適的回應（緩動、壓扁、聲音、粒子、震動，甚至一雙眼睛），再各自加上開關，讓你前後對照。規則、功能、文案都不動。網頁小遊戲、按鈕、計數器、表單這類介面細節，以及用程式做的動畫和影片都適用。零依賴，也訂好了可讀性、減少動態和手機效能的底線。

## 靈感來自這支影片

靈感來自 Martin Jonasson 和 Petri Purho 的演講 **[Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg)**。他們用 15 分鐘，把一個陽春的打磚塊遊戲一次加一個小效果，加到整個活起來。非常推薦大家去看，就算你不做遊戲也值得。

## 安裝

```bash
npx skills add theclancyjack/juice-it
```

Claude Code:

```bash
claude plugin marketplace add theclancyjack/juice-it
claude plugin install juice-it@juice-it
```

手動安裝：把 `skills/juice-it` 複製到 `~/.claude/skills/`。想用中文版，就用翻譯版取代裡面的 `SKILL.md`。

## 怎麼用

> 替這個打磚塊遊戲加點手感。
>
> 加入購物車的按鈕很平，幫我修細節。
>
> 這段標題動畫不夠有力。

## 15 種手法

<table>
<tr>
<td width="50%" valign="top"><img src="media/color.gif" alt="顏色" width="100%"><br><b>顏色</b><br>先分出主角、目標、危險，再談特效</td>
<td width="50%" valign="top"><img src="media/entrance.gif" alt="進場緩動" width="100%"><br><b>進場緩動</b><br>位移、旋轉、縮放一起動，衝過頭再回來；每個物件隨機延遲</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/follow.gif" alt="平滑跟隨" width="100%"><br><b>平滑跟隨</b><br>每一格走完剩下距離的 10%，不需要動畫引擎</td>
<td width="50%" valign="top"><img src="media/stretch.gif" alt="擠壓與伸展" width="100%"><br><b>擠壓與伸展</b><br>沿著速度方向拉長，撞到時壓扁</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/wobble.gif" alt="晃動" width="100%"><br><b>晃動</b><br>每次撞擊都用彈簧收尾</td>
<td width="50%" valign="top"><img src="media/flash.gif" alt="撞擊反白" width="100%"><br><b>撞擊反白</b><br>被打到的東西瞬間變白，再淡回來</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/chain.gif" alt="連鎖反應" width="100%"><br><b>連鎖反應</b><br>打中一個，同類物件一起輕抖；x 先動，y 晚 0.05 秒</td>
<td width="50%" valign="top"><img src="media/elasticwall.gif" alt="環境會彈" width="100%"><br><b>環境會彈</b><br>牆、線、容器被碰到會彎</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/sound.gif" alt="聲音" width="100%"><br><b>聲音</b><br>演講說這是最划算的一項。每種事件一個聲音；連擊時音階往上，停 1 秒歸零</td>
<td width="50%" valign="top"><img src="media/particles.gif" alt="粒子" width="100%"><br><b>粒子</b><br>碎屑往撞擊的反方向噴；好事就噴彩帶</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/exit.gif" alt="好好退場" width="100%"><br><b>好好退場</b><br>消失的東西會被推開、旋轉、變暗、碎裂、掉落。變暗是為了和還在場上的分開</td>
<td width="50%" valign="top"><img src="media/trail.gif" alt="拖尾" width="100%"><br><b>拖尾</b><br>記住走過的位置，畫一條由粗到細的線</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/shake.gif" alt="畫面震動" width="100%"><br><b>畫面震動</b><br>往撞擊的反方向推，再讓彈簧拉回來</td>
<td width="50%" valign="top"><img src="media/eyes.gif" alt="眼睛" width="100%"><br><b>眼睛</b><br>加上會看向重點、會眨的眼睛；嘴巴隨距離變表情</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/hitstop.gif" alt="命中停格" width="100%"><br><b>命中停格</b><br>命中瞬間，時間幾乎停住。原始碼裡有，演講沒提到</td>
<td width="50%"></td>
</tr>
</table>

**[閱讀完整 skill](translations/SKILL.zh-TW.md)**

| 網頁 | 動畫 |
| --- | --- |
| ![網頁](media/web.gif) | ![動畫](media/animation.gif) |

## 出處

整理自 Martin Jonasson 與 Petri Purho 的演講 [Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg)（2012），數值對照過他們公開的[原始碼](https://github.com/grapefrukt/juicy-breakout)。本專案獨立製作，與兩位講者無關。這裡的程式、畫面和 GIF 都是重新做的；網頁、動畫與無障礙的部分是我們補充的。

翻譯由 AI 完成，歡迎母語使用者指正。

## 授權

[MIT](LICENSE) · [NOTICE](NOTICE)
