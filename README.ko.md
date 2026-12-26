# juice-it

**웹 게임, 인터페이스, 코드 애니메이션의 동작은 그대로 두고 손맛을 더합니다.**

[English](README.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · [日本語](README.ja.md) · **한국어**

![juice-it](media/hero.gif)

AI 에이전트용 스킬입니다. 15가지 기법과 각각의 시작값, 마지막에 켜고 끄며 비교하는 절차가 들어 있습니다. 왼쪽은 원래 상태, 오른쪽은 기법을 넣은 상태입니다.

**[데모 해 보기](https://theclancyjack.github.io/juice-it/?lang=ko)**<br>장면 세 개, 효과마다 있는 스위치, 누르고 있으면 원래 상태를 보여 주는 버튼이 있습니다.

## 왜 만들었나

AI는 작동하는 게임이나 페이지를 한 번에 만들 수 있지만, 결과는 밋밋할 때가 많습니다. 누르면 무언가 바뀌고, 그걸로 끝입니다. 이 스킬은 그 빠진 부분을 채우는 방법을 에이전트에게 알려 줍니다. 프로젝트의 모든 사건을 적고, 사건마다 어울리는 반응(이징, 찌그러짐, 소리, 파티클, 흔들림, 때로는 눈 한 쌍)을 고른 뒤, 비교할 수 있도록 각각 스위치를 답니다. 규칙, 기능, 문구는 건드리지 않습니다. 웹 게임, 버튼·카운터·폼 같은 인터페이스 디테일, 코드로 만든 애니메이션과 영상에 쓸 수 있습니다. 의존성이 없고, 가독성, 움직임 줄이기, 휴대폰 성능에 대한 최저선도 담고 있습니다.

## 이 강연에서 영감을 받았습니다

아이디어는 Martin Jonasson과 Petri Purho의 강연 **[Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg)** 에서 왔습니다. 두 사람은 15분 동안 단순한 벽돌깨기에 작은 효과를 하나씩 더해 살아 있는 게임으로 만듭니다. 게임을 만들지 않더라도 꼭 보시길 추천합니다.

## 설치

```bash
npx skills add theclancyjack/juice-it
```

Claude Code:

```bash
claude plugin marketplace add theclancyjack/juice-it
claude plugin install juice-it@juice-it
```

직접 설치하려면 `skills/juice-it`을 `~/.claude/skills/`에 복사하세요. 한국어로 쓰려면 안의 `SKILL.md`를 번역본으로 바꾸세요.

## 사용법

> 이 벽돌깨기 게임에 손맛을 더해 줘.
>
> 장바구니 버튼이 밋밋해. 디테일을 다듬어 줘.
>
> 이 타이틀 애니메이션에 힘이 더 필요해.

## 15가지 기법

<table>
<tr>
<td width="50%" valign="top"><img src="media/color.gif" alt="색" width="100%"><br><b>색</b><br>효과보다 먼저 주인공, 목표, 위험을 색으로 구분한다</td>
<td width="50%" valign="top"><img src="media/entrance.gif" alt="부드러운 등장" width="100%"><br><b>부드러운 등장</b><br>이동, 회전, 크기를 함께 바꾸고 살짝 지나쳤다가 돌아온다. 물체마다 무작위로 늦춘다</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/follow.gif" alt="부드럽게 따라가기" width="100%"><br><b>부드럽게 따라가기</b><br>프레임마다 남은 거리의 10%를 간다. 애니메이션 엔진이 필요 없다</td>
<td width="50%" valign="top"><img src="media/stretch.gif" alt="찌그러짐과 늘어남" width="100%"><br><b>찌그러짐과 늘어남</b><br>속도 방향으로 늘리고, 부딪히면 납작하게 한다</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/wobble.gif" alt="출렁임" width="100%"><br><b>출렁임</b><br>모든 충돌을 점점 잦아드는 스프링으로 마무리한다</td>
<td width="50%" valign="top"><img src="media/flash.gif" alt="피격 섬광" width="100%"><br><b>피격 섬광</b><br>맞은 물체를 순간 하얗게 만들고 원래 색으로 되돌린다</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/chain.gif" alt="연쇄 반응" width="100%"><br><b>연쇄 반응</b><br>하나가 맞으면 같은 종류가 모두 살짝 떨린다. x가 먼저, y는 0.05초 뒤</td>
<td width="50%" valign="top"><img src="media/elasticwall.gif" alt="주변도 튕긴다" width="100%"><br><b>주변도 튕긴다</b><br>벽, 선, 틀이 닿으면 휜다</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/sound.gif" alt="소리" width="100%"><br><b>소리</b><br>강연에서 가성비가 가장 높다고 꼽았다. 사건마다 다른 소리, 연속되면 음이 올라가고 1초 쉬면 처음으로</td>
<td width="50%" valign="top"><img src="media/particles.gif" alt="파티클" width="100%"><br><b>파티클</b><br>충돌 반대 방향으로 작은 조각을 뿌린다. 좋은 일에는 색종이</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/exit.gif" alt="제대로 된 퇴장" width="100%"><br><b>제대로 된 퇴장</b><br>사라지는 물체는 밀리고, 돌고, 어두워지고, 깨져 떨어진다. 어둡게 하면 남아 있는 것과 구분된다</td>
<td width="50%" valign="top"><img src="media/trail.gif" alt="잔상" width="100%"><br><b>잔상</b><br>지나온 위치를 기억해 점점 가늘어지는 선을 그린다</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/shake.gif" alt="화면 흔들림" width="100%"><br><b>화면 흔들림</b><br>충돌 반대 방향으로 화면을 밀고 스프링으로 되돌린다</td>
<td width="50%" valign="top"><img src="media/eyes.gif" alt="눈" width="100%"><br><b>눈</b><br>중요한 것을 바라보고 깜빡이는 눈을 단다. 입은 거리에 따라 바뀐다</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/hitstop.gif" alt="히트스톱" width="100%"><br><b>히트스톱</b><br>맞는 순간 시간이 거의 멈춘다. 소스 코드에 있고 강연에는 나오지 않는다</td>
<td width="50%"></td>
</tr>
</table>

**[스킬 전문 읽기](translations/SKILL.ko.md)**

| 웹 | 애니메이션 |
| --- | --- |
| ![웹](media/web.gif) | ![애니메이션](media/animation.gif) |

## 출처

Martin Jonasson과 Petri Purho의 강연 [Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg)(2012)을 바탕으로 하고, 두 사람이 공개한 [소스 코드](https://github.com/grapefrukt/juicy-breakout)로 값을 확인했습니다. 독립 프로젝트이며 강연자와 관계가 없습니다. 코드, 그림, GIF는 새로 만들었습니다. 웹, 애니메이션, 접근성 지침은 직접 추가한 내용입니다.

번역에는 AI를 사용했습니다. 원어민의 수정 제안을 환영합니다.

## 라이선스

[MIT](LICENSE) · [NOTICE](NOTICE)
