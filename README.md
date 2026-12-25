# 권호주 — Web Publisher Portfolio

웹 표준과 유지보수에 강한 웹 퍼블리셔 **권호주**의 개인 포트폴리오 웹사이트입니다.

- **Live**: https://baeo4703.github.io/portfolio/

---

## 주요 특징
- **시맨틱 마크업 & 웹 접근성**: 랜드마크 구조, 키보드 포커스(`:focus-visible`), 명도 대비 준수
- **반응형 UI**: 모바일·태블릿·데스크톱 전 구간 대응 레이아웃
- **테마 및 인터랙션**: 시스템 설정 연동 다크/라이트 모드, 스크롤 진행 바, 리빌 애니메이션, 마우스 스포트라이트 카드
- **인터랙티브 비교 데모**: [AI 보조 퍼블리싱 vs 수작업 리팩토링](https://baeo4703.github.io/portfolio/demos/ai-vs-manual/index.html) 라이브 뷰어 포함
- **유지보수 중심 아키텍처**: 콘텐츠 데이터(`src/data.ts`)와 UI 컴포넌트 분리

---

## 기술 스택
- **Core**: React 19, TypeScript 5.7, Vite 7
- **Styling**: Tailwind CSS v4 (`@theme`, OKLCH 컬러 토큰), Pretendard 폰트
- **Motion & Icons**: Motion 12, Lucide React
- **Infra & CI/CD**: GitHub Actions (GitHub Pages 자동 배포), Docker (Multi-stage + Nginx)

---

## 디렉토리 구조
```text
├── public/
│   └── demos/ai-vs-manual/   # 비교 실험 리포트 & Before/After 데모
├── src/
│   ├── components/           # 섹션별 UI 컴포넌트 (Navbar, Hero, About, Projects, Contact 등)
│   ├── data.ts               # 프로필·스킬·프로젝트·경력 데이터
│   └── index.css             # Tailwind v4 테마 토큰 및 커스텀 유틸리티
├── Dockerfile                # Node 빌드 → Nginx 정적 서빙 멀티 스테이지
├── nginx.conf                # gzip 압축, 캐시 정책, 보안 헤더, SPA 라우팅
└── compose.yaml              # 로컬 운영/개발 컨테이너 구성
```

---

## 로컬 실행
```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 프로덕션 빌드 (dist/)
```

### Docker 실행
```bash
# 프로덕션 빌드 및 실행 (http://localhost:8080)
docker compose up -d --build

# 개발 모드 HMR (http://localhost:5173)
docker compose --profile dev up --build dev
```

---

## 배포
`main` 브랜치에 push 시 GitHub Actions를 통해 자동 빌드 및 배포됩니다.
- **GitHub Pages** (`.github/workflows/deploy-pages.yml`): 정적 사이트 자동 배포
- **GHCR** (`.github/workflows/docker.yml`): `ghcr.io/baeo4703/portfolio` 컨테이너 이미지 빌드 및 배포
