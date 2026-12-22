// ✏️ 이 파일만 수정하면 포트폴리오 내용이 전부 바뀝니다.

export const profile = {
  name: "홍길동",
  role: "Frontend Developer",
  tagline: "사용자 경험을 코드로 설계하는 웹 개발자",
  intro:
    "React와 TypeScript를 중심으로 빠르고 접근성 높은 웹 서비스를 만듭니다. 성능 최적화와 디자인 시스템 구축에 관심이 많으며, 사용자의 작은 불편까지 해결하는 것을 좋아합니다.",
  email: "hello@example.com",
  location: "Seoul, Korea",
  github: "https://github.com/your-id",
  linkedin: "https://linkedin.com/in/your-id",
  blog: "https://velog.io/@your-id",
  resumeUrl: "#",
};

export const stats = [
  { value: "4+", label: "년 경력" },
  { value: "30+", label: "완료 프로젝트" },
  { value: "98", label: "평균 Lighthouse" },
];

export const skills = [
  {
    category: "Frontend",
    items: ["React 19", "Next.js 15", "TypeScript", "Tailwind CSS", "Motion", "Zustand", "TanStack Query"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Hono", "tRPC", "Prisma", "PostgreSQL", "Supabase"],
  },
  {
    category: "DevOps & Tools",
    items: ["Vercel", "Docker", "GitHub Actions", "Vite", "Vitest", "Playwright", "Figma"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  emoji: string;
  demo?: string;
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "AI 여행 플래너",
    description:
      "LLM 기반으로 여행 일정을 자동 생성하고 지도 위에 시각화하는 서비스. 스트리밍 응답과 낙관적 UI로 체감 속도를 60% 개선했습니다.",
    tags: ["Next.js", "AI SDK", "Supabase", "Mapbox"],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    emoji: "✈️",
    demo: "#",
    repo: "#",
    featured: true,
  },
  {
    title: "실시간 협업 칸반",
    description: "WebSocket과 CRDT로 구현한 실시간 동시 편집 칸반 보드. 오프라인에서도 동작합니다.",
    tags: ["React", "Yjs", "Hono", "Cloudflare"],
    gradient: "from-emerald-400 to-cyan-500",
    emoji: "📋",
    demo: "#",
    repo: "#",
  },
  {
    title: "디자인 시스템",
    description: "사내 40+ 컴포넌트 라이브러리. Storybook 문서화와 접근성(WCAG 2.2 AA) 준수.",
    tags: ["TypeScript", "Radix UI", "Storybook"],
    gradient: "from-orange-400 to-rose-500",
    emoji: "🎨",
    repo: "#",
  },
  {
    title: "커머스 대시보드",
    description: "대용량 주문 데이터를 가상 스크롤과 차트로 시각화하는 관리자 대시보드.",
    tags: ["React", "TanStack", "Recharts"],
    gradient: "from-sky-400 to-blue-600",
    emoji: "📊",
    demo: "#",
  },
];

export const experiences = [
  {
    period: "2024 — 현재",
    company: "테크 스타트업 A",
    role: "Frontend Engineer",
    description: "Next.js App Router 마이그레이션 주도, Core Web Vitals 전 지표 Good 달성.",
  },
  {
    period: "2022 — 2024",
    company: "IT 서비스 기업 B",
    role: "Web Developer",
    description: "React 기반 B2B SaaS 개발, 디자인 시스템 구축 및 번들 사이즈 45% 감소.",
  },
  {
    period: "2021 — 2022",
    company: "웹 에이전시 C",
    role: "Junior Developer",
    description: "다양한 기업 웹사이트 퍼블리싱 및 반응형 인터랙션 구현.",
  },
];
