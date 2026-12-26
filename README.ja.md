# juice-it

**Web ゲーム、UI、コードで作るアニメーションを、仕様はそのままで気持ちよくします。**

[English](README.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · **日本語** · [한국어](README.ko.md)

![juice-it](media/hero.gif)

AI エージェント用のスキルです。15 の手法とそれぞれの初期値、最後にオンとオフを見比べる手順が入っています。左が元の状態、右が手法を加えた状態です。

**[デモで遊ぶ](https://theclancyjack.github.io/juice-it/?lang=ja)**<br>3 つのシーン、効果ごとのスイッチ、押している間だけ元の状態を見られるボタンがあります。

## なぜ作ったか

AI は動くゲームやページを一度で作れますが、触ってみると物足りないことがよくあります。押すと何かが変わり、それで終わりです。このスキルは、その足りない部分をエージェントに教えます。プロジェクト内の出来事をすべて書き出し、それぞれに合う反応（イージング、つぶし、音、パーティクル、揺れ、ときには目）を選び、見比べられるように 1 つずつスイッチを付けます。ルール、機能、文言は変えません。Web ゲーム、ボタンやカウンター、フォームなどの UI、コードで作るアニメーションや動画に使えます。依存ライブラリはなく、読みやすさ、動きを減らす設定、スマートフォンでの動作についての最低ラインも含みます。

## この講演に着想を得ました

アイデアの元は、Martin Jonasson と Petri Purho の講演 **[Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg)** です。素朴なブロック崩しに小さな効果を 1 つずつ加え、15 分で生き生きとしたゲームに変えていきます。ゲームを作らない人にも、ぜひ見てほしい動画です。

## インストール

```bash
npx skills add theclancyjack/juice-it
```

Claude Code:

```bash
claude plugin marketplace add theclancyjack/juice-it
claude plugin install juice-it@juice-it
```

手動の場合は `skills/juice-it` を `~/.claude/skills/` にコピーします。日本語で使うには、中の `SKILL.md` を翻訳版に置き換えてください。

## 使い方

> このブロック崩しをもっと気持ちよくして。
>
> カートに入れるボタンの手応えが薄いので、細部を磨いて。
>
> このタイトルアニメーションにもっと勢いがほしい。

## 15 の手法

<table>
<tr>
<td width="50%" valign="top"><img src="media/color.gif" alt="色" width="100%"><br><b>色</b><br>効果より先に、主役・標的・危険を色で分ける</td>
<td width="50%" valign="top"><img src="media/entrance.gif" alt="イージングで登場" width="100%"><br><b>イージングで登場</b><br>移動・回転・拡大を同時に行い、行き過ぎてから戻す。物ごとにランダムに遅らせる</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/follow.gif" alt="なめらかに追う" width="100%"><br><b>なめらかに追う</b><br>毎フレーム、残り距離の 10% を進む。アニメーションエンジンは不要</td>
<td width="50%" valign="top"><img src="media/stretch.gif" alt="つぶしと伸ばし" width="100%"><br><b>つぶしと伸ばし</b><br>速度の方向に伸ばし、ぶつかったらつぶす</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/wobble.gif" alt="ぷるぷる揺れる" width="100%"><br><b>ぷるぷる揺れる</b><br>衝突の終わりは必ず減衰するばねで締める</td>
<td width="50%" valign="top"><img src="media/flash.gif" alt="ヒットで白く光る" width="100%"><br><b>ヒットで白く光る</b><br>当たった物を一瞬白くして、元の色に戻す</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/chain.gif" alt="連鎖反応" width="100%"><br><b>連鎖反応</b><br>1 つ当たると同じ種類の物がすべて小さく揺れる。x が先、y は 0.05 秒後</td>
<td width="50%" valign="top"><img src="media/elasticwall.gif" alt="まわりも弾む" width="100%"><br><b>まわりも弾む</b><br>壁、線、枠が触れられるとしなる</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/sound.gif" alt="音" width="100%"><br><b>音</b><br>講演では最も費用対効果が高いとされる。出来事ごとに別の音。連続すると音階が上がり、1 秒空くと戻る</td>
<td width="50%" valign="top"><img src="media/particles.gif" alt="パーティクル" width="100%"><br><b>パーティクル</b><br>衝突と逆向きに小さな破片を飛ばす。うれしい場面は紙吹雪</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/exit.gif" alt="きちんと退場" width="100%"><br><b>きちんと退場</b><br>消える物は押され、回り、暗くなり、割れて落ちる。暗くするのは残っている物と区別するため</td>
<td width="50%" valign="top"><img src="media/trail.gif" alt="軌跡" width="100%"><br><b>軌跡</b><br>通った位置を覚え、だんだん細くなる線を描く</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/shake.gif" alt="画面の揺れ" width="100%"><br><b>画面の揺れ</b><br>衝突と逆向きに画面を押し、ばねで戻す</td>
<td width="50%" valign="top"><img src="media/eyes.gif" alt="目" width="100%"><br><b>目</b><br>大事な物を見つめ、まばたきする目を付ける。口は距離に応じて変わる</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/hitstop.gif" alt="ヒットストップ" width="100%"><br><b>ヒットストップ</b><br>当たった瞬間、時間がほぼ止まる。ソースコードにあり、講演では触れていない</td>
<td width="50%"></td>
</tr>
</table>

**[スキル全文を読む](translations/SKILL.ja.md)**

| Web | アニメ |
| --- | --- |
| ![Web](media/web.gif) | ![アニメ](media/animation.gif) |

## 出典

Martin Jonasson と Petri Purho の講演 [Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg)（2012）をもとに、公開されている[ソースコード](https://github.com/grapefrukt/juicy-breakout)で数値を確認しました。独立したプロジェクトで、講演者とは関係ありません。コード、絵、GIF は新しく作ったものです。Web、アニメーション、アクセシビリティの指針は独自に加えました。

翻訳には AI を使っています。母語話者からの修正を歓迎します。

## ライセンス

[MIT](LICENSE) · [NOTICE](NOTICE)
