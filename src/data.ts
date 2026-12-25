// ✏️ 이 파일만 수정하면 포트폴리오 내용이 전부 바뀝니다.
// 빈 문자열("")인 링크는 화면에서 자동으로 숨겨집니다.

export const profile = {
  name: "권호주",
  role: "Web Publisher",
  roleKo: "웹 퍼블리셔",
  tagline: "웹 표준과 유지보수에 강한, 실전형 웹 퍼블리셔",
  intro: [
    "진주 소재 웹 에이전시에서 약 1년 10개월간 다양한 웹사이트의 유지보수, 반응형 퍼블리싱, 크로스브라우징 이슈 해결을 담당했습니다.",
    "그누보드5와 영카트5 기반의 테마·스킨 커스터마이징부터 기존 코드의 레이아웃 오류 수정까지 실무 운영 전반에 익숙합니다.",
    "최근에는 AI 보조 워크플로우와 웹 표준·성능 최적화(Lighthouse)를 결합해 더 가볍고 오래가는 웹 UI를 만드는 데 집중하고 있습니다.",
  ],
  email: "ghwn5908@gmail.com",
  location: "경상남도 진주시",
  github: "https://github.com/baeo4703",
  linkedin: "",
  blog: "",
  resumeUrl: "",
};

export const stats = [
  { value: "1년 10개월", label: "실무 경력" },
  { value: "G5 · YC5", label: "커스터마이징" },
  { value: "3", label: "포트폴리오 프로젝트" },
];

export const skills = [
  {
    category: "Markup & Style",
    items: ["HTML5", "CSS3", "반응형 웹 퍼블리싱", "크로스브라우징 디버깅", "웹 접근성"],
  },
  {
    category: "Script & Server",
    items: ["JavaScript", "jQuery", "PHP"],
  },
  {
    category: "CMS & Tools",
    items: ["그누보드5", "영카트5", "Lighthouse", "Chrome DevTools", "GitHub Pages", "AI 보조 워크플로우"],
  },
];

export type Project = {
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  status: string;
  gradient: string;
  emoji: string;
  demo?: string;
  repo?: string;
  link?: string; // 노션/PDF/블로그 등
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "그누보드5 / 영카트5 커스터마이징",
    subtitle: "실무 유지보수 사례",
    description:
      "에이전시 재직 중 진행한 게시판 · 쇼핑몰 테마/스킨 수정 및 운영 유지보수 사례입니다. 비공개 소스는 Before/After 화면과 구조 요약으로 구성했습니다.",
    tags: ["그누보드5", "영카트5", "PHP", "HTML5", "CSS3", "jQuery"],
    status: "실무 경력",
    gradient: "from-emerald-500 to-teal-600",
    emoji: "🛠️",
    link: "",
    featured: true,
  },
  {
    title: "크로스브라우징 & 반응형 트러블슈팅",
    subtitle: "문제 해결 노트",
    description:
      "모바일 · 태블릿 레이아웃 깨짐과 브라우저별 스타일 차이를 원인 분석부터 수정까지 정리한 문제 해결 기록입니다.",
    tags: ["HTML5", "CSS3", "JavaScript", "jQuery"],
    status: "실무 경력",
    gradient: "from-sky-500 to-indigo-600",
    emoji: "📱",
    link: "",
  },
  {
    title: "AI 보조 퍼블리싱 vs 수작업 리팩토링",
    subtitle: "비교 실험 리포트",
    description:
      "동일 시안을 AI 초안과 리팩토링본으로 비교하며 시맨틱 태그 · 접근성 · 반응형 깨짐 수정 과정을 직접 확인할 수 있는 인터랙티브 실험 리포트입니다.",
    tags: ["HTML5", "CSS3", "웹 접근성", "반응형", "Chrome DevTools"],
    status: "라이브 데모",
    gradient: "from-violet-500 to-fuchsia-500",
    emoji: "🤖",
    demo: "./demos/ai-vs-manual/index.html",
    link: "",
  },
];

export const experiences = [
  {
    period: "2024.10 — 2026.09",
    company: "유니드(Unid)",
    companyNote: "진주 웹 에이전시",
    role: "웹 퍼블리셔",
    description: [
      "웹사이트 유지보수 및 레이아웃 오류 수정",
      "크로스브라우징 이슈 분석 · 해결",
      "반응형 웹 퍼블리싱",
      "그누보드5 / 영카트5 테마 · 스킨 커스터마이징",
    ],
  },
];
