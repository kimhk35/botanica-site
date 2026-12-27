# BOTANICA 만든 사람들 · 사용한 자료

## 배경음악 (모두 CC0 — 저작권 없이 자유 이용, 표기 의무 없음. 감사의 뜻으로 적는다)

| 화면 | 곡 | 작곡 | 원본 | 라이선스 |
|---|---|---|---|---|
| 온실·도감·연구 노트 | Wooden Inn | Indieteur | https://opengameart.org/content/wooden-inn | CC0 |
| 정원 상점·식물 시장 | Buy Something! (Shop Theme) | CleytonKauffman | https://opengameart.org/content/shop-theme | CC0 |
| 경매장 | (Basically not) Fusion Jazz | Spring Spring | https://opengameart.org/content/basically-not-fusion-jazz | CC0 |
| 보태니카 마블 | Happy Music | Aharabada | https://opengameart.org/content/happy-music-wip | CC0 |

- 원본 파일: `assets-src/music/` (내려받은 그대로)
- 게임용 파일: `public/music/*.mp3` — ffmpeg로 소리 크기 통일(loudnorm I=-20 LUFS), 128kbps MP3로 변환
- 라이선스 확인일: 2026-10-17 (각 원본 페이지의 License 항목이 CC0임을 확인)

## 효과음 (모두 CC0 — 사용자가 확인 페이지에서 고름, 2026-10-17)

| 상황 | 소리 | 원본 파일 | 출처 |
|---|---|---|---|
| 버튼 누름 | 톡 | click_001 | Kenney — Interface Sounds (kenney.nl/assets/interface-sounds) |
| 물 주기 | 촤악 물소리 | ws.mp3 (0.15~1.15초) | ezwa — 6 Short Water Splashes (opengameart.org/content/6-short-water-splashes) |
| 비료 주기 | 톡톡 | footstep_grass_002 | Kenney — Impact Sounds (kenney.nl/assets/impact-sounds) |
| 씨앗 심기 | 삽으로 흙 | shovel.ogg | themightyglider — Shovel Sound (opengameart.org/content/shovel-sound) |
| 수확 | 바스락 | 20 Rustles 몽타주 (0.27~1.47초) | qubodup — 20 Rustles (opengameart.org/content/20-rustles-dry-leaves) |
| 판매 | 동전 짤랑 | handleCoins2 | Kenney — RPG Audio (kenney.nl/assets/rpg-audio) |
| 큰 돈 벌기 | 칩 촤르륵 | chips-handle-3 | Kenney — Casino Audio (kenney.nl/assets/casino-audio) |
| 하루 보내기 | 스틸드럼 아침 | jingles_STEEL02 | Kenney — Music Jingles (kenney.nl/assets/music-jingles) |
| 자라서 모습이 바뀜 | 보글 퐁 | pop.ogg | farfadet46 — Bubbles Pop (opengameart.org/content/bubbles-pop) |
| 경매 입찰 | 나무 망치 | impactWood_heavy_000 | Kenney — Impact Sounds |
| 입찰에서 밀림 | 갸웃 | question_002 | Kenney — Interface Sounds |
| 꼬투리 열기 | 톡 떨어짐 | drop_002 | Kenney — Interface Sounds |
| 새 품종 발견 | 피치카토 반짝 | jingles_PIZZI03 | Kenney — Music Jingles |
| 레벨업 · 전설 탄생 | 스틸드럼 팡파르 | jingles_STEEL07 | Kenney — Music Jingles |
| 업적 · 보상 | 오케스트라 짠 | jingles_HIT15 | Kenney — Music Jingles |
| 구매 · 설치 | 확인 띠링 | confirmation_001 | Kenney — Interface Sounds |
| 안 돼요 | 톡 (낮게) | error_006 | Kenney — Interface Sounds |

- 원본 묶음: `assets-src/sfx-packs/` (git에는 올리지 않음), 후보 만들기: `scripts/sfx-candidates.py`
- 게임용 파일: `public/sfx/*.mp3` — 가장 큰 지점 기준으로 크기 맞춤(자주 나는 소리 작게, 드문 축하 크게)

## 날씨 소리
- 빗소리·새소리는 Web Audio로 프로그램이 직접 만든 소리 (외부 자료 없음)

## 동물 울음소리 (CC0·퍼블릭 도메인 — 사용자가 확인 페이지에서 고름)

| 동물 | 소리 | 원본 파일 | 출처 |
|---|---|---|---|
| dog | 아기 강아지 멍! | oga/baby/Bark.ogg | OpenGameArt — Baby Animals Sounds Pack (CC0) |
| cat | 새끼 고양이 냐옹 | oga/kitten_mew-1.wav | OpenGameArt (CC0) |
| cow | 아기 소 음매 | oga/baby/Moo.ogg | OpenGameArt — Baby Animals Sounds Pack (CC0) |
| sheep | 양 메에 | oga/sheep_baa.flac | OpenGameArt (CC0) |
| chick | 병아리 삐약삐약 | oga/baby/Peeps.ogg | OpenGameArt — Baby Animals Sounds Pack (CC0) |
| pig | 아기 돼지 꿀! | oga/baby/Squeal.ogg | OpenGameArt — Baby Animals Sounds Pack (CC0) |
| pony | 망아지 히힝 | oga/baby/Whinny.ogg | OpenGameArt — Baby Animals Sounds Pack (CC0) |
| hamster | 찍찍 | oga/mouse-2.wav | OpenGameArt (CC0) |

- 원본: `assets-src/animal-sounds/` (OpenGameArt CC0 묶음 · Wikimedia Commons 라이선스는 commons/licenses.json)
