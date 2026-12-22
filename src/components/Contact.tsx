import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { experiences, profile } from "../data";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Reveal, Section } from "./Reveal";

export function Experience() {
  return (
    <Section id="experience" eyebrow="04 — Experience" title="경력">
      <ol className="relative ml-3 border-l border-zinc-200 dark:border-white/10">
        {experiences.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.1}>
            <li className="relative mb-10 pl-8 last:mb-0">
              <span className="absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-white bg-brand-500 ring-4 ring-brand-500/20 dark:border-zinc-950" />
              <p className="font-mono text-sm text-zinc-500">{e.period}</p>
              <h3 className="mt-1 text-xl font-bold text-zinc-900 dark:text-white">
                {e.role} <span className="text-brand-500">@ {e.company}</span>
              </h3>
              {e.companyNote && <p className="text-sm text-zinc-500">{e.companyNote}</p>}
              <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-5 text-zinc-600 marker:text-brand-500 dark:text-zinc-400">
                {e.description.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 별도 백엔드 없이 메일 클라이언트로 연결 (Formspree 등으로 교체 가능)
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`[포트폴리오 문의] ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n회신: ${data.get("email")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const input =
    "w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-white/10 dark:bg-white/5";

  return (
    <Section id="contact" eyebrow="05 — Contact" title="함께 일해요">
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal>
          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            새로운 프로젝트, 협업 제안, 혹은 가벼운 커피챗도 환영합니다. 편하게 연락주세요! ☕
          </p>
          <div className="glass mt-8 flex items-center justify-between gap-3 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
                <Mail size={20} />
              </div>
              <span className="font-medium">{profile.email}</span>
            </div>
            <button onClick={copyEmail} aria-label="이메일 복사" className="grid size-9 place-items-center rounded-lg transition hover:bg-zinc-100 dark:hover:bg-white/10">
              {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
            </button>
          </div>
          <div className="mt-4 flex gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-medium transition hover:-translate-y-0.5">
              <GithubIcon className="size-4" /> GitHub
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-medium transition hover:-translate-y-0.5">
                <LinkedinIcon className="size-4" /> LinkedIn
              </a>
            )}
            {profile.blog && (
              <a href={profile.blog} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-medium transition hover:-translate-y-0.5">
                ✍️ Blog
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="glass space-y-4 rounded-3xl p-6">
            <input name="name" required placeholder="이름" className={input} />
            <input name="email" type="email" required placeholder="이메일" className={input} />
            <textarea name="message" required rows={5} placeholder="메시지를 입력하세요" className={`${input} resize-none`} />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-fuchsia-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:opacity-90"
            >
              <Send size={18} /> 메시지 보내기
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-white/10">
      © {new Date().getFullYear()} {profile.name}. {profile.role}. Built with React, TypeScript & Tailwind CSS.
    </footer>
  );
}
