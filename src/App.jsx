import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Mail } from "lucide-react";

const profile = {
  name: "Kaixin Wang",
  subtitle: "Sketchbook / Digital Method / Portfolio",
  intro: "Hi,\nThis is Kaixin Wang's Sketchbook.",
  email: "1226wangkaixin@gmail.com",
};

const works = [
  {
    title: "Quiet Branches",
    year: "2026",
    category: "Drawing",
    text: "A pencil study about silence, texture, and the rhythm of branches.",
    image:
      "https://images.unsplash.com/photo-1622737133809-d95047b9e673?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Archive of Small Things",
    year: "2025",
    category: "Research",
    text: "Collecting ordinary digital traces and turning them into a soft visual index.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Interface Notes",
    year: "2025",
    category: "Web Experiment",
    text: "A small browser-based page where navigation feels like turning notebook pages.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200&auto=format&fit=crop",
  },
];

function PencilTree() {
  return (
    <svg viewBox="0 0 520 660" className="h-[56vh] min-h-[420px] w-full max-w-[520px] overflow-visible" aria-label="pencil tree drawing">
      <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6"/></filter>
      <g filter="url(#rough)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-800">
        <motion.path initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.8 }} d="M270 620 C250 560 255 500 278 445 C300 392 295 348 260 300 C228 258 220 210 242 160" strokeWidth="3" />
        <motion.path initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.7, delay: 0.15 }} d="M275 446 C330 404 372 360 382 306 C390 260 424 228 478 206" strokeWidth="2.4" />
        <motion.path initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.7, delay: 0.25 }} d="M264 360 C210 330 172 288 154 236 C138 190 100 165 55 142" strokeWidth="2.2" />
        <motion.path initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.5, delay: 0.35 }} d="M244 188 C285 168 310 138 312 92 C314 62 340 36 380 22" strokeWidth="1.7" />
        <motion.path initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.5, delay: 0.45 }} d="M232 178 C192 154 170 124 168 84 C166 52 136 30 95 20" strokeWidth="1.7" />
        <path d="M272 506 C242 480 214 452 184 430 M278 470 C320 455 358 430 395 388 M255 326 C218 312 184 294 152 270 M287 404 C330 385 356 370 380 338 M243 238 C210 218 182 198 150 174 M248 160 C222 130 200 100 184 70" strokeWidth="1.25" opacity="0.8" />
        {Array.from({ length: 36 }).map((_, i) => {
          const x = 120 + Math.sin(i * 1.7) * 170 + (i % 5) * 24;
          const y = 50 + i * 13 + Math.cos(i * 1.2) * 32;
          return <path key={i} d={`M${x} ${y} q${10 + (i % 6)} ${-8 + (i % 4)} ${24 + (i % 10)} ${4 + (i % 7)}`} strokeWidth="0.75" opacity="0.35" />;
        })}
      </g>
    </svg>
  );
}

function BackgroundSketch() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f8f8f6]">
      <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "radial-gradient(#111 0.8px, transparent 0.8px)", backgroundSize: "12px 12px" }} />
      <div className="absolute -left-[10vw] -top-[12vh] h-[130vh] w-[80vw] rotate-[-10deg] opacity-[0.07] blur-[0.2px]">
        <PencilTree />
      </div>
    </div>
  );
}

export default function PortfolioSite() {
  const [active, setActive] = useState(0);
  const work = works[active];

  const next = () => setActive((value) => (value + 1) % works.length);
  const prev = () => setActive((value) => (value - 1 + works.length) % works.length);

  const pageLabel = useMemo(() => `${active + 1}/${works.length}`, [active]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f8f6] font-serif text-zinc-900 selection:bg-zinc-900 selection:text-white">
      <BackgroundSketch />

      <header className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-8 py-7 text-[13px] text-zinc-500 md:px-16">
        <a href="#works" className="transition hover:text-zinc-950">Works</a>
        <a href="#experience" className="transition hover:text-zinc-950">Experience</a>
        <a href="#about" className="transition hover:text-zinc-950">About</a>
      </header>

      <section className="relative grid min-h-screen place-items-center px-6 pt-20">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="grid w-full max-w-6xl items-center gap-8 md:grid-cols-[0.72fr_1fr]">
          <aside className="z-10 max-w-[360px] justify-self-start text-left md:translate-y-8">
            <p className="whitespace-pre-line text-[15px] leading-8 tracking-wide text-zinc-700">{profile.intro}</p>
            <div className="mt-20 text-center text-[13px] text-zinc-500 md:text-left">Let’s Flip Through It.</div>
          </aside>

          <div className="relative grid place-items-center">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, rotate: -1.2, scale: 0.98 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 1.2, scale: 0.98 }} transition={{ duration: 0.55 }} className="relative grid place-items-center">
                <PencilTree />
                <div className="absolute bottom-8 left-1/2 w-[280px] -translate-x-1/2 text-center text-[12px] uppercase tracking-[0.35em] text-zinc-400">{work.category}</div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <button onClick={prev} className="absolute left-6 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-zinc-200 bg-white/50 text-zinc-500 backdrop-blur transition hover:bg-white hover:text-zinc-950 md:left-12" aria-label="Previous work"><ArrowLeft size={18} /></button>
        <button onClick={next} className="absolute right-6 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-zinc-200 bg-white/50 text-zinc-500 backdrop-blur transition hover:bg-white hover:text-zinc-950 md:right-12" aria-label="Next work"><ArrowRight size={18} /></button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[12px] tracking-[0.3em] text-zinc-400">{pageLabel}</div>
      </section>

      <section id="works" className="relative mx-auto grid max-w-6xl gap-10 px-6 py-28 md:grid-cols-[0.8fr_1.2fr] md:px-12">
        <div className="sticky top-24 h-fit">
          <p className="mb-4 text-[12px] uppercase tracking-[0.4em] text-zinc-400">Selected work</p>
          <h1 className="max-w-sm text-5xl leading-none tracking-[-0.06em] md:text-7xl">A quiet index of visible thoughts.</h1>
        </div>

        <div className="space-y-5">
          {works.map((item, index) => (
            <button key={item.title} onClick={() => setActive(index)} className="group grid w-full gap-5 border-t border-zinc-200 py-6 text-left md:grid-cols-[0.28fr_1fr_auto]">
              <span className="text-[12px] tracking-[0.25em] text-zinc-400">0{index + 1}</span>
              <span>
                <span className="block text-2xl tracking-[-0.04em] text-zinc-900 md:text-4xl">{item.title}</span>
                <span className="mt-3 block max-w-xl text-sm leading-7 text-zinc-500">{item.text}</span>
              </span>
              <span className="flex items-center gap-3 text-[12px] text-zinc-400">{item.year}<ExternalLink className="transition group-hover:translate-x-1 group-hover:-translate-y-1" size={15} /></span>
            </button>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-6 py-24 md:px-12">
        <div className="grid border-y border-zinc-200 py-12 md:grid-cols-[0.5fr_1fr]">
          <p className="text-[12px] uppercase tracking-[0.4em] text-zinc-400">Experience</p>
          <div className="space-y-8 text-xl leading-10 tracking-[-0.03em] text-zinc-700 md:text-3xl">
            <p>Digital Methods, Copenhagen University. Researching interfaces, archives, visual systems and everyday internet culture.</p>
            <p className="text-base leading-8 text-zinc-500">这里可以换成你的学习经历、项目经历、实习经历。保持克制，不要堆满，留白就是这个风格的呼吸。</p>
          </div>
        </div>
      </section>

      <footer id="about" className="px-6 pb-12 pt-20 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 border-t border-zinc-200 pt-8 text-sm text-zinc-500 md:flex-row">
          <p>{profile.subtitle}</p>
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition hover:text-zinc-950"><Mail size={15} /> {profile.email}</a>
        </div>
      </footer>
    </main>
  );
}
