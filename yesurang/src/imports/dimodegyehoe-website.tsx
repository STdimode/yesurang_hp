디모데교회 웹사이트를 아래 명세대로 정확히 구현해줘. 모든 코드는 /src/app/App.tsx 단일 파일에 작성하고, React Router는 사용하지 않아. 인라인 스타일(style 객체)로만 작성하고 Tailwind 클래스는 사용하지 마. lucide-react 아이콘만 사용해.

## 폰트 & 기본 설정
- fontFamily: "'Noto Sans KR','Apple SD Gothic Neo',sans-serif"
- 전체 래퍼에 overflowX: "hidden"

## 이미지 (Unsplash 검색)
아래 용도별로 Unsplash에서 이미지를 검색해서 사용해:
1. HERO_FOREST: "misty forest pine trees morning light" (w=1600)
2. BIBLE_IMG: "open bible sunset light dramatic" (w=1080)
3. CROSS_IMG: "wooden cross church faith" (w=800)
4. READING_IMG: "bible reading hands pages" (w=800)
5. PRAISE_IMG: "person standing field sunset worship praise" (w=800)
6. GREEN_LEAVES: "green leaves nature bokeh olive" (w=1280)
7. G_FLOWERS: "wildflowers field nature bokeh" (w=700)
8. G_COFFEE: "coffee cup latte art cafe table" (w=700)
9. G_HANDS: "hands holding water baptism" (w=700)
10. G_BIBLE: "bible reading hands pages" (w=700)
11. G_CHERRY: "spring cherry blossom pink flowers bright" (w=700)

## 1. 헤더 (fixed, z-index 200)
- 높이 56px, 배경 rgba(20,20,20,0.95), position fixed, top 0, left/right 0
- maxWidth 1200, 가운데 정렬, padding 0 24px
- 왼쪽: "SP" 텍스트(border 1px solid white, fontSize 11, fontWeight 700, padding 2px 5px) + "디모데교회" (fontSize 16, fontWeight 700, white)
- 가운데: 네비게이션 링크 7개 — ["교회소개", "예배와전망", "다음세대", "교육과훈련", "선교", "교제와 나눔", "온라인헌정"], gap 26, fontSize 13, color rgba(255,255,255,0.88)
- 오른쪽: "로그인", "회원가입" (fontSize 12, white) + Menu 아이콘(lucide-react, size 20)

## 2. 히어로 섹션 (height 660px, z-index 1)
- 배경: HERO_FOREST 이미지 (objectFit cover) + 오버레이 rgba(0,0,0,0.42)
- 좌우 화살표: ChevronLeft/ChevronRight (size 46, strokeWidth 1.5), 반투명 white
- 중앙 콘텐츠 (paddingTop 96px):
  - 제목: "예수님을 따라\n복음을 전파하는 제자된 교회" (fontSize 38, fontWeight 700, white, textShadow "0 2px 12px rgba(0,0,0,0.5)")
  - 부제: "하나님의 말씀이 점점 왕성하여..." 3줄 (fontSize 13, lineHeight 2, rgba(255,255,255,0.88))
  - 6개 아이콘 박스: ["인사말", "교회비전", "교회연혁", "예배안내", "오시는 길", "교회일정"], 각 92x92px, background rgba(255,255,255,0.92), 각 아이콘은 30x30 SVG로 직접 구현 (봉투, 과녁, 표, 달력형 등)
  - 슬라이드 인디케이터: 4개 점(8x8 원형), 현재 활성=white, 비활성=rgba(255,255,255,0.32)
- heroSlide useState로 관리

## 3. 설교 + 교제와 나눔 (하나의 section으로 통합)
- 전체 배경: #f7f7f7, position relative, z-index 5

### 3-1. 설교 영역
- maxWidth 1200, margin 0 auto, padding 0 24px, display flex
- 왼쪽: 성경 이미지 (BIBLE_IMG)
  - width 420px, flexShrink 0, marginTop -130px (히어로에 130px 걸침)
  - boxShadow "0 20px 60px rgba(0,0,0,0.55)", z-index 20
  - 이미지 height 300px, objectFit cover
  - 빨간 재생 버튼: 우하단(bottom 16, right 16), 46x46 원형, background #dc2626, Play 아이콘(size 18, fill white, marginLeft 3)
- 오른쪽: 다크 패널
  - flex 1, background #1e1e1e, padding 38px 56px
  - "디모데교회" (fontSize 26, fontWeight 700, white)
  - "Sermon" (fontSize 18, italic, color #666)
  - 버튼 4개 (gap 12): LIVE(배경 #111, 빨간점+LIVE 텍스트), 주일예배/전망예배/특별예배(border 1px solid #555, 텍스트 2줄)

### 3-2. 교제와 나눔
- maxWidth 1200, padding 64px 24px
- 제목: "교제와 나눔" (fontSize 22, fontWeight 700, #222) + "Church News" (fontSize 17, italic, #999, fontWeight 400), display flex, alignItems baseline, gap 14
- 3열 그리드(gap 24), 카드 3개:
  - 카드 데이터: [{교회소식, CROSS_IMG}, {주보보기, READING_IMG}, {신앙탐방, PRAISE_IMG}]
  - 카드 이미지(height 200px): clipPath "polygon(0% 0%, 100% 0%, 100% 100%, 62% 100%, 62% 78%, 0% 78%)" — 왼쪽 하단에 가로 62%, 높이 22%의 직사각형 노치
  - 노치 내부 (position absolute, bottom 14, left 22, right "calc(38% + 10px)"): "자료실" 텍스트(color #c8a96e, fontSize 11, letterSpacing 0.06em, fontWeight 600) + Plus 아이콘(size 18, color #888), flex로 세로 중앙 정렬, justifyContent space-between
  - 카드 하단: 제목(fontSize 16, fontWeight 700, #222) + 설명(fontSize 13, #888), padding "0 22px 22px"
  - 호버: boxShadow 변경 (0 4px 24px → 0 8px 36px)

## 4. 다음세대 섹션
- 배경: GREEN_LEAVES 이미지 + 그라데이션 오버레이 linear-gradient(135deg, rgba(155,178,62,0.85), rgba(108,136,40,0.82), rgba(72,104,30,0.80))
- padding 88px 24px
- 상단 원형 장식: 44x44 반투명 원 안에 22x22 반투명 원
- "Next Generation" (fontSize 13, letterSpacing 0.24em, rgba(255,255,255,0.82))
- "디모데교회의 다음세대" (fontSize 34, fontWeight 700, white)
- 설명 텍스트 (fontSize 14, rgba(255,255,255,0.88))
- 5개 원형 버튼: ["영아부", "유치부", "아동부", "중고등부", "청년부"], 130x130px, border 2px solid rgba(255,255,255,0.9), 호버시 background rgba(255,255,255,0.18)

## 5. 갤러리 (무한 루프 캐러셀)
- 배경 #2b2d29, padding 58px 0, overflow hidden
- 왼쪽 패널 (width 220, paddingRight 40, paddingLeft "max(24px, calc(50vw - 576px))"):
  - "Gallery" (italic, #888, fontSize 14)
  - "갤러리" (fontSize 38, fontWeight 700, white)
  - "디모데 교회의 행사" (#888, fontSize 13)
  - 5개 dot 인디케이터 (7x7px, gap 7, active=white, inactive=#555)
  - Prev/Next 버튼 (34x34, border 1px solid #555, ChevronLeft/Right size 16)
- 오른쪽: 무한 슬라이딩 스트립
  - 5개 이미지를 3배로 복제 (총 15개), GW=290px, gap=14px
  - gIdx 초기값 = 5 (두 번째 복사본 시작)
  - transform translateX로 이동, transition 0.5s cubic-bezier(0.4,0,0.2,1)
  - onTransitionEnd에서 gIdx가 범위 밖이면 noAnim=true로 설정 후 중간 복사본으로 점프, requestAnimationFrame 2중 콜백으로 다시 애니메이션 활성화
  - 이미지 호버시 scale(1.06)

## 6. 푸터
- 배경 #1a1a1a, padding 36px 24px
- maxWidth 1200, flex, space-between
- 왼쪽: "대한예수교장로회 디모데교회" (fontSize 13, fontWeight 600, white), "감장행 담임목사" (#666, fontSize 12), 구분선(30x1, #3a3a3a), 주소/전화(#666, fontSize 12, lineHeight 1.9)
- 오른쪽: 저작권 정보 (#4a4a4a, fontSize 11)

## 7. 스크롤 투 탑 버튼
- position fixed, bottom 24, right 24, 42x42px, background #555, z-index 300
- ArrowUp 아이콘(size 18), 호버시 background #444

## 스타일 헬퍼 함수
- arrowBtn(side): 히어로 화살표 스타일
- sermonBtn(live): 설교 버튼 스타일
- galBtn(): 갤러리 화살표 버튼 스타일

모든 hover 효과는 onMouseEnter/onMouseLeave 인라인 이벤트로 처리해.