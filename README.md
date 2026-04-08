# 묘묘의 성장 설계소 — 브랜드 랜딩페이지

> "당신의 막막함을 성장의 구조로 바꾸는 곳, 묘묘의 성장 설계소"

브랜드맵(`묘묘_브랜드맵_20260406.md`)과 PRD(`묘묘_브랜드_랜딩페이지 PRD_20260406.md`) 기반으로 제작된 신뢰 기반 전환형 랜딩페이지입니다.

---

## 🆕 최근 업데이트 (2026-04-06)
- 히어로 섹션 전면 재설계: min-height 90vh, 55:45 그리드, 64px 헤딩, letter-spacing -0.03em
- 히어로 비주얼: AI 인물 사진 → 오브젝트 flat lay (rotate -3deg, border-radius 24px)
- 플로팅 카드 2개 (map / trending-up) 무한 float 애니메이션
- 하단 스탯 바 추가 (12년 / AI / 1:1 / 서울시50+)
- 헤딩 언더라인 grow 애니메이션 (hero-heading-em::after)
- 섹션 eyebrow 레이블 "성장 설계소 · GROWTH ARCHITECT"

---

## ✅ 구현된 기능

### 페이지 섹션 (PRD 4.1 구조 전체 반영)
| 섹션 | 설명 |
|------|------|
| **히어로** | 메인 슬로건 A · 보조 카피 · 강의/코칭/상담 3개 CTA · 경로 SVG 데코 |
| **공감/문제 정의** | 사용자 언어 3가지 Pain Point 카드 · 대형 따옴표 장식 · 인사이트 바 |
| **해결 방식** | 왜→무엇→어떻게 타임라인 시각화 · 일반 AI 교육 vs 묘묘 비교 블록 |
| **서비스 소개** | 강의·코칭·상담 3개 카드 (각 CTA 포함) · 특징 포인트 리스트 |
| **중간 CTA** | 다크 배경 인용형 전환 유도 배너 |
| **신뢰 근거** | 4개 핵심 수치 스탯 + 5개 신뢰 근거 카드 |
| **브랜드 철학** | 다크 배경 대형 인용문 · 핵심 가치 칩 5개 |
| **최종 CTA** | 피치 배경 · 강의/코칭/상담 3카드 · 코칭 추천 배지 |

### 디자인 시스템 (PRD 9.x 완전 반영)
- **컬러**: Brand Peach `#F4A57A` / Sky Blue `#6AAFE6` / Warm White `#FDFAF7` / Cream `#F5EFE6` / Dark `#2C2825`
- **타이포**: Playfair Display (영문 헤딩) · Noto Serif KR (한국어 헤딩) · Pretendard (본문) · Gowun Batang (철학 인용)
- **섹션 배경**: PRD 9.2 섹션별 배경 배정 기준 그대로 적용
- **버튼**: Primary(피치) · Secondary(아웃라인) · Ghost(텍스트+화살표) · Pill 형태

### 인터랙션 (PRD 9.7 반영)
- **Fade-up 스크롤 애니메이션**: Intersection Observer, stagger delay 적용
- **숫자 카운터**: 12년 경험 count-up 애니메이션
- **히어로 카드**: 섹션별 자연스러운 float 애니메이션
- **타임라인 stagger**: 왼쪽→오른쪽 순차 등장
- **CTA 리플 효과**: 클릭 시 물결 효과
- **네비 활성 표시**: 스크롤 위치에 따른 현재 섹션 표시
- **`prefers-reduced-motion` 완전 지원**

### 반응형 (PRD 10 반영)
- Mobile `< 768px` · Tablet `< 1024px` · Desktop `> 1024px`
- 모바일 햄버거 메뉴 + 포커스 트랩 + ESC 닫기
- 터치 영역 최소 44×44px 확보

### 접근성 (PRD 9.8 반영)
- 시맨틱 HTML (header, main, section, article, nav, footer)
- ARIA 레이블, aria-hidden, aria-expanded, aria-controls
- focus-visible 아웃라인 표시
- alt/aria-label 처리
- Skip to main content 구조

---

## 📁 파일 구조

```
index.html          메인 랜딩페이지
css/
  style.css         디자인 시스템 전체 (컬러·타이포·레이아웃·컴포넌트·반응형)
js/
  main.js           인터랙션 (스크롤 애니메이션·카운터·메뉴·리플)
docs/
  brand_map.md      브랜드맵 원본
  prd.md            PRD 원본
```

---

## ⚙️ 외부 의존성 (CDN)

| 라이브러리 | 용도 |
|-----------|------|
| Google Fonts (Playfair Display, Noto Serif KR, Gowun Batang) | 타이포그래피 |
| Pretendard (jsDelivr CDN) | 본문 폰트 |
| Lucide Icons (unpkg) | 아이콘 |

---

## 🔧 미완료 / 추후 확정 필요 항목 (PRD 15 기준)

- [ ] **구글 폼 링크 연결** — CTA 버튼의 `href="https://forms.gle/"` 값을 실제 폼 URL로 교체 필요
- [ ] **CTA별 폼 분리 여부** 결정
- [ ] **실제 사용 후기/사례** 콘텐츠 삽입
- [ ] **강의/코칭 상세 설명 문구** 최종 확정
- [ ] **묘묘 캐릭터 일러스트** 제작 후 히어로 비주얼에 삽입
- [ ] **히어로 섹션 실제 사진** 촬영 후 교체
- [ ] **GA/GTM 분석 코드** 삽입 (KPI 추적용)
- [ ] **가격 정책** 확정 후 노출 여부 결정
- [ ] **하루링 앱 소개 섹션** 추가 가능

---

## 💡 권장 다음 단계

1. 구글 폼 링크 3개(강의/코칭/상담) 교체
2. 묘묘 캐릭터 일러스트 제작 후 히어로 영역 교체
3. 강의 현장 사진 확보 후 신뢰 근거 섹션에 삽입
4. Google Analytics 연동
5. 도메인 연결 후 퍼블리시
