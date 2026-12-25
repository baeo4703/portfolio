# 프로젝트 핸드오프 & AI 작업 가이드 (AGENTS.md)

> **모든 AI 에이전트는 작업을 시작하기 전에 이 문서를 가장 먼저 읽고 현재 상태와 규칙을 파악하세요.**

---

## 1. 프로젝트 개요 및 현재 상태

- **프로젝트**: 권호주(Web Publisher / 웹 퍼블리셔) 개인 포트폴리오 웹사이트
- **로컬 작업 경로**: `D:\dev\portfolio`
  - 주의: 다른 경로(초기 scratch 디렉토리 등)에 사본이 남아 있을 수 있으나 **구버전**이므로 반드시 `D:\dev\portfolio`에서만 작업할 것.
- **GitHub 저장소**: https://github.com/baeo4703/portfolio (`main` 브랜치)
- **라이브 사이트**: https://baeo4703.github.io/portfolio/ (GitHub Pages 자동 배포 동작 중)
- **Docker 이미지**: `ghcr.io/baeo4703/portfolio:latest` (GitHub Actions 자동 빌드·푸시 동작 중)

---

## 2. AI 작업 시 필수 규칙

1. **언어**: 모든 설명, 커밋 메시지, UI 텍스트는 **한국어**를 기본으로 한다.
2. **D 드라이브 원칙**: 모든 다운로드·신규 프로젝트·패키지 설치는 **D 드라이브**에서 진행한다.
   - npm 전역 캐시는 이미 `D:\dev\npm-cache`로 설정되어 있다.
   - 프로젝트 루트에 Windows 경로(`D:\...`)가 적힌 `.npmrc`를 만들지 말 것 (GitHub Actions Linux 러너에서 빌드 실패 원인).
3. **콘텐츠 수정 위치**: 이름·소개·스킬·프로젝트·경력 수정은 `src/data.ts`를 중심으로 관리한다.
   - `linkedin`, `blog`, `resumeUrl`, `demo`, `repo`, `link`가 빈 문자열(`""`)이면 화면에서 자동으로 숨겨진다.
4. **배포 전 검증**: `main` 브랜치에 push하면 GitHub Pages와 GHCR 이미지가 자동 배포되므로, 푸시 전 반드시 `npm run build` 통과를 확인한다.
5. **하위 경로 유지**: `vite.config.ts`의 `base: process.env.BASE_PATH || "/"` 설정을 유지해야 GitHub Pages(`/portfolio/`)에서 정적 자산이 깨지지 않는다.
6. **문서 동기화**: 중요한 결정 사항이나 TODO가 변경되면 이 `AGENTS.md`도 함께 업데이트한다.

---

## 3. 기술 스택 및 구조

- **Frontend**: React 19, TypeScript 5.7, Vite 7, Tailwind CSS v4 (`@tailwindcss/vite`, CSS-first `@theme`), Motion 12 (`motion/react`), Lucide React, Pretendard 폰트
- **Docker**:
  - `Dockerfile`: 멀티 스테이지 (`deps` → `dev` / `build` → `prod` `nginx:1.27-alpine`)
  - `compose.yaml`: 운영 `web` (`http://localhost:8080`), 개발 `dev` (`--profile dev`, `http://localhost:5173`)
  - `nginx.conf`: gzip, `/assets/` 장기 캐시, 보안 헤더, SPA fallback
- **CI/CD (`.github/workflows/`)**:
  - `deploy-pages.yml`: `main` push 시 `BASE_PATH` 주입 후 GitHub Pages 자동 배포 (Pages Source는 GitHub Actions로 설정 완료)
  - `docker.yml`: `main` / `v*.*.*` 태그 push 시 GHCR에 이미지 빌드·푸시 (PR에서는 빌드 검증만)

### 주요 파일
| 파일 | 역할 |
|---|---|
| `src/data.ts` | 포트폴리오 전체 데이터 (프로필, 통계, 스킬, 프로젝트, 경력) |
| `src/components/Navbar.tsx` | 스크롤 진행 바, 글래스모피즘 네비게이션, 다크/라이트 모드 토글 |
| `src/components/Hero.tsx` | 히어로 섹션, 구직 배지, CTA, 통계 |
| `src/components/About.tsx` | 자기소개, 퍼블리셔 핵심 강점 4종, 기술 스택(`Skills`) |
| `src/components/Projects.tsx` | 프로젝트 카드 (마우스 스포트라이트, 상태 배지, Featured 2열 확장) |
| `src/components/Contact.tsx` | 경력 타임라인(`Experience`), 이메일 복사, `mailto` 문의 폼, 푸터 |
| `src/index.css` | Tailwind v4 `@theme`, 커스텀 유틸리티(`glass`, `text-gradient`), 다크모드 |

---

## 4. 지금까지의 진행 이력 및 결정 사항

1. **초기 제작**: React 19 + Vite 7 + Tailwind CSS v4 + Motion 기반 포트폴리오 제작 (`73b2904`).
2. **Docker화 & D 드라이브 이전**: `Dockerfile`, `compose.yaml`, `nginx.conf` 추가. 프로젝트 및 npm 캐시를 D 드라이브(`D:\dev\portfolio`, `D:\dev\npm-cache`)로 이전하고 로컬 Docker Desktop 빌드·실행 검증 완료.
3. **GitHub 연동 & 자동 배포**: `baeo4703/portfolio` 연결, GitHub Pages + GHCR 워크플로 추가 및 정상 배포 확인 (`1be4fd1`).
4. **개인 프로필 반영** (`65a5dc8`):
   - **이름 / 직무**: 권호주 / Web Publisher (웹 퍼블리셔)
   - **지역 / 이메일**: 경상남도 진주시 / `ghwn5908@gmail.com`
   - **경력**: 유니드(Unid, 진주 웹 에이전시) 약 1년 10개월 — 웹사이트 유지보수, 크로스브라우징, 반응형 퍼블리싱, 그누보드5/영카트5 커스터마이징
   - **강점 카드**: 웹 표준·시맨틱 / 반응형·크로스브라우징 / 유지보수 / 성능 최적화
5. **프로젝트 조정** (`b25ea24`):
   - **결정 사항**: *"윤슬로스터스 리뉴얼"* 프로젝트는 진행하지 않기로 하여 **제거함** (다시 추가하지 말 것).
   - 현재 3개 프로젝트 구성 (2열 그리드 균형을 위해 실무 사례를 대표 카드로 배치):
     1. `그누보드5 / 영카트5 커스터마이징` (실무 경력, `featured: true`)
     2. `크로스브라우징 & 반응형 트러블슈팅` (실무 경력)
     3. `AI 보조 퍼블리싱 vs 수작업 리팩토링` (라이브 데모 완료: `public/demos/ai-vs-manual/index.html`)

---

## 5. 남은 TODO (추후 사용자 확인 후 반영)

- [x] `src/data.ts` → `experiences[0].period`: `"2024.10 — 2026.09"` 반영 완료
- [ ] `src/data.ts` → 각 프로젝트의 `link`에 노션/PDF/블로그 정리본 URL 입력
- [ ] `src/data.ts` → `profile`의 `linkedin`, `blog`, `resumeUrl` (필요 시) 입력
- [ ] `src/data.ts` → `stats`에 실무 유지보수 사이트 건수 확정 시 반영
- [ ] 로컬 Docker 반영이 필요할 때: `docker compose up -d --build` 실행 (현재 GitHub Pages만 최신 상태)
- [ ] (선택) 로컬 Docker Desktop의 `Disk image location`을 `D:\Docker\wsl`로 변경해 C 드라이브 용량 절약

---

## 6. 자주 쓰는 명령어 (`D:\dev\portfolio`)

```powershell
# 로컬 개발 / 빌드
npm run dev
npm run build

# Docker 운영(8080) / 개발(5173)
docker compose up -d --build
docker compose --profile dev up --build dev
docker compose down

# GitHub Pages & GHCR 자동 배포
git add -A; git commit -m "메시지"; git push origin main
```

- **환경 참고**: D 드라이브 파일 시스템 특성상 Git `safe.directory`(`D:/dev/portfolio`)가 등록되어 있으며, Docker 개발 모드에서는 `CHOKIDAR_USEPOLLING=true`를 사용한다.
