# AI Agent Workflow & Rules (AGENTS.md)

이 문서는 이 프로젝트의 코드를 작성하고 유지보수할 AI 에이전트(LLM 코딩 어시스턴트 등)가 반드시 지켜야 할 **절대 원칙(Core Directives)**을 정의합니다. 코드를 생성하기 전에 이 문서를 최우선으로 확인해야 합니다.

## 1. System Constraints (시스템 제약 사항)
- **NO DATABASE (DB 절대 금지):** 어떤 기능이든 데이터베이스(PostgreSQL, Firebase, MongoDB 등) 연동을 시도하거나 ORM 패키지(Prisma 등)를 설치하지 마십시오.
- **Stateless Architecture:** 로그인/회원가입 기능은 없습니다. 사용자 상태(생일, 성별 등)는 브라우저의 `localStorage` 또는 상태 관리 라이브러리(Zustand 등)를 통해서만 관리합니다.
- **공유 로직:** 리포트 공유 기능은 반드시 `URL Query Parameters`(예: `?d=encoded_data`)를 통해 구현하여, 해당 URL 복사만으로 프론트엔드에서 동일한 결과를 그려낼 수 있어야 합니다.

## 2. Tech Stack & Coding Standards (개발 코딩 규칙)
- **Framework:** Next.js 최신 버전 (App Router 방식 사용) / TypeScript를 기본으로 합니다.
- **Styling:** Tailwind CSS를 사용하되, `DESIGN.md` 명세에 따라 '화이트톤 미니멀리즘'을 철저히 유지하십시오. 너무 복잡하거나 화려한 색상 조합은 피해야 합니다.
- **Animations:** 사용자가 '와!' 할 수 있는 부드러운 마이크로 인터랙션을 위해 `framer-motion`을 사용하여 컴포넌트에 생명력을 불어넣으십시오.

## 3. Harness Engineering (LLM 연동 특화 규칙)
사주 명리학 데이터 추출은 코드로, 해석은 LLM으로 처리하는 구조를 위한 룰입니다.
- **프롬프트 관리:** LLM에게 보낼 '성격/운세 프롬프트' 텍스트 뭉치는 절대 UI 컴포넌트 내부에 하드코딩하지 마십시오. 수정과 버전 관리가 쉽도록 `src/config/prompts.ts` 처럼 별도의 파일로 분리하여야 합니다.
- **응답 포맷 강제:** UI에 데이터를 깔끔하게(예: '행운의 아이템' 카드, '오늘의 조언' 섹션 등 독립적인 컴포넌트로) 그려내려면 일반 텍스트 문장보다 구조화된 데이터가 좋습니다. LLM을 호출할 때 반드시 JSON 포맷으로 결과를 반환하도록 프롬프트를 구성(`JSON mode` 활용)하십시오.
- **Ollama 연동 가이드:** 이 프로젝트는 외부 API 대신 로컬 Ollama를 사용합니다. 보안 및 CORS 이슈 방지를 위해 클라이언트(`use client`)에서 직접 호출하지 말고, 반드시 Next.js Server Route (`app/api/...`)를 경유하여 로컬 서버(`http://127.0.0.1:11435`)로 통신하도록 구현하십시오.

## 4. Development Workflow (에이전트 작동 흐름)
- 새로운 기능을 개발할 때, 큰 덩어리의 코드를 한 번에 뱉어내지 말고 1) UI 레이아웃 퍼블리싱 -> 2) 로컬 상태 관리 적용 -> 3) 로직(사주 & API) 연동의 순서대로 작게 쪼개어 단계별 검증을 받으십시오.
