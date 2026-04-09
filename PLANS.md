# Implementation Plans (개발 마일스톤 및 계획)

이 문서는 프로젝트가 어떻게 나뉘어져서 점진적으로 개발되는지를 보여주는 단계별 구축 계획입니다.

## Phase 1: Foundation & UI Mockup (기반 세팅 및 퍼블리싱)
- Next.js (App Router) 초기 셋팅 및 Tailwind CSS, Framer Motion 연동.
- 앱의 전체적인 화이트톤 미니멀리즘 골격(레이아웃) 잡기.
- 더미(Dummy) 데이터를 활용하여 캘린더 화면, 리포트 카드 디자인 먼저 완성.
- **목표:** 눈에 보이는 예쁜 디자인과 매끄러운 뷰어(화면 전환) 구성 완료.

## Phase 2: Flow & State Management (사용자 흐름 및 상태 관리)
- `docs/product-specs/new-user-onboarding.md` 에 정의된 토스 스타일의 '스텝별 정보 입력 폼' 구현.
- 입력된 생년월일시 정보를 브라우저의 `localStorage` 에 저장/불러오기 기능 구현 (재방문 시 스킵용).
- 만세력 계산식(라이브러리 등)을 붙여서 내가 입력한 날짜가 실제 '사주 8글자 텍스트'로 변환되는지 테스트.
- **목표:** 프론트엔드 환경에서 온보딩(입력)부터 만세력 추출까지의 데이터 파이프라인 연결.

## Phase 3: Ollama Integration (로컬 AI 심기)
- 개발 환경(로컬 컴퓨터)에 Ollama 설치 및 최적의 경량 한국어 지원 모델(예: Llama3, Qwen 등) 준비.
- Next.js API Routes(`app/api/saju/route.ts`)를 만들어 로컬에서 돌아가는 Ollama REST API(`http://127.0.0.1:11435`) 연결.
- 시스템 프롬프트를 분리하여 Ollama가 구조화된 형태 (JSON)로 친근한 운세 리포트를 반환하도록 튜닝.
- **목표:** 진짜 사주 데이터를 Ollama를 통해 해석받아서 화면에 예쁘게 그리기 완료.

## Phase 4: Polish & Refine (디테일 개선 및 핵심 경험 강화)
- LLM 응답 시 지연되는 2~3초 간, 빈 화면 대신 아름다운 '로딩 트랜지션' 추가(별자리 궤적, 잉크 번짐 등).
- URL 파라미터(`?data=...`)를 활용한 리포트 공유 기능 및 이미지 캡처(html-to-image) 추가.
- 최종적으로 전체 반응형을 다듬고 폰트 사이즈 최적화 진행.
- **목표:** MVP 개발 완료.
