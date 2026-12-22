import { motion } from "motion/react";
import { ArrowDown, ArrowRight, Download, MapPin } from "lucide-react";
import { profile, stats } from "../data";
import { GithubIcon, LinkedinIcon } from "./Icons";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.15 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } }),
};

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden px-6 pt-24">
      {/* 배경: 그라디언트 블롭 + 그리드 */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 size-96 animate-blob rounded-full bg-brand-500/30 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 size-80 animate-blob rounded-full bg-fuchsia-500/25 blur-3xl [animation-delay:-5s]" />
        <div className="absolute bottom-1/4 left-1/2 size-72 animate-blob rounded-full bg-cyan-400/25 blur-3xl [animation-delay:-9s]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] bg-[size:48px_48px]" />
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <motion.div initial="hidden" animate="show" className="max-w-3xl">
          <motion.div custom={0} variants={fadeUp} className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            새로운 기회를 찾고 있어요
          </motion.div>

          <motion.h1 custom={1} variants={fadeUp} className="mt-6 text-5xl leading-tight font-extrabold tracking-tight text-zinc-900 md:text-7xl dark:text-white">
            안녕하세요,
            <br />
            <span className="text-gradient">{profile.role}</span>
            <br />
            {profile.name}입니다.
          </motion.h1>

          <motion.p custom={2} variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {profile.tagline}. <span className="inline-flex items-center gap-1 text-zinc-500"><MapPin size={16} />{profile.location}</span>
          </motion.p>

          <motion.div custom={3} variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl dark:bg-white dark:text-zinc-900"
            >
              프로젝트 보기 <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold transition hover:-translate-y-0.5">
                <Download size={18} /> 이력서
              </a>
            )}
            <div className="ml-1 flex gap-1">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-11 place-items-center rounded-xl transition hover:bg-zinc-100 dark:hover:bg-white/10">
                <GithubIcon className="size-5" />
              </a>
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-xl transition hover:bg-zinc-100 dark:hover:bg-white/10">
                  <LinkedinIcon className="size-5" />
                </a>
              )}
            </div>
          </motion.div>

          <motion.dl custom={4} variants={fadeUp} className="mt-16 grid max-w-xl grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-sm text-zinc-500">{s.label}</dt>
                <dd className="text-xl font-bold whitespace-nowrap text-zinc-900 sm:text-3xl dark:text-white">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="아래로 스크롤"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-400"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown />
      </motion.a>
    </section>
  );
}
