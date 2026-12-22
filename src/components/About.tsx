import { Code2, Gauge, MonitorSmartphone, Wrench } from "lucide-react";
import { profile, skills } from "../data";
import { Reveal, Section } from "./Reveal";

const values = [
  { icon: Code2, title: "웹 표준 · 시맨틱", desc: "의미에 맞는 마크업으로 접근성과 검색 친화성을 챙깁니다." },
  { icon: MonitorSmartphone, title: "반응형 · 크로스브라우징", desc: "어떤 기기와 브라우저에서도 깨지지 않는 화면을 만듭니다." },
  { icon: Wrench, title: "유지보수", desc: "기존 코드를 빠르게 파악하고 안전하게 고칩니다." },
  { icon: Gauge, title: "성능 최적화", desc: "Lighthouse 지표로 더 가볍고 빠른 UI를 만듭니다." },
];

export function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="저는 이런 개발자예요">
      <div className="grid gap-12 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="relative mx-auto aspect-square max-w-xs">
            <div className="absolute inset-0 rotate-6 rounded-3xl bg-gradient-to-br from-brand-500 to-fuchsia-500 opacity-80" />
            <div className="glass relative grid size-full place-items-center rounded-3xl text-8xl">🧑‍💻</div>
          </div>
        </Reveal>
        <div className="md:col-span-3">
          <Reveal>
            <div className="space-y-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {profile.intro.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="glass h-full rounded-2xl p-5 transition hover:-translate-y-1">
                  <v.icon className="text-brand-500" />
                  <h3 className="mt-3 font-semibold text-zinc-900 dark:text-white">{v.title}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="02 — Skills" title="기술 스택">
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.1}>
            <div className="glass h-full rounded-3xl p-7">
              <h3 className="font-mono text-sm font-semibold tracking-wider text-brand-500 uppercase">{group.category}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium transition hover:border-brand-500 hover:text-brand-500 dark:border-white/10 dark:bg-white/5"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
