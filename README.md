# 💻 권호주 — Web Publisher Portfolio

> 🤖 **AI 에이전트 필독**: 프로젝트의 현재 상태, 진행 이력, 결정 사항 및 작업 규칙은 [`AGENTS.md`](./AGENTS.md)에 정리되어 있습니다. 작업 전 반드시 먼저 확인하세요.

- **라이브 사이트**: https://baeo4703.github.io/portfolio/
- **Docker 이미지**: `ghcr.io/baeo4703/portfolio:latest`

## Tech Stack
- **React 19** + **TypeScript**
- **Vite 7** — 초고속 개발 서버/빌드
- **Tailwind CSS v4** — CSS-first 설정 (`@theme`, OKLCH 컬러)
- **Motion** (구 Framer Motion) — 스크롤/진입 애니메이션
- **Lucide** 아이콘, **Pretendard** 폰트

## 기능
- 다크/라이트 모드 (시스템 설정 연동 + 저장)
- 스크롤 진행 바, 글래스모피즘 네비게이션, 모바일 메뉴
- 스크롤 리빌 애니메이션, 마우스 스포트라이트 프로젝트 카드
- 경력 타임라인, 이메일 복사, 문의 폼(mailto)
- 반응형 / 시맨틱 마크업 / 접근성 고려

## 시작하기
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ 생성
```

## 🐳 Docker로 실행
```bash
# 프로덕션 (Nginx) → http://localhost:8080
docker compose up -d --build
docker compose down

# 개발 모드 (HMR, src 폴더 실시간 반영) → http://localhost:5173
docker compose --profile dev up --build dev
```
- `Dockerfile`: 멀티 스테이지 (deps → dev / build → prod)
- 최종 이미지는 `nginx:alpine` + 빌드 결과물만 포함 (약 50MB)
- `nginx.conf`: gzip, 정적 자산 장기 캐시, 보안 헤더, SPA 라우팅

## 내용 수정
`src/data.ts` 파일 하나만 수정하면 이름, 소개, 스킬, 프로젝트, 경력이 모두 반영됩니다.

## 🚀 자동 배포 (GitHub Actions)
| 워크플로 | 트리거 | 결과 |
|---|---|---|
| `deploy-pages.yml` | `main` push | GitHub Pages 배포 → `https://<id>.github.io/<repo>/` |
| `docker.yml` | `main`/`v*` 태그 push, PR | `ghcr.io/<id>/<repo>` 이미지 (PR은 빌드 검증만) |

최초 1회 설정: GitHub 저장소 → **Settings → Pages → Source: GitHub Actions**

```bash
# 버전 태그로 이미지 릴리스
git tag v1.0.0 && git push origin v1.0.0

# 어디서든 실행
docker run -d -p 8080:80 ghcr.io/<id>/<repo>:latest
```
