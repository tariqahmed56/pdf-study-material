export const dynamic = "force-dynamic";

import WhatWeOffer from "@/components/WhatWeOffer";
import LatestCards from "@/components/LatestCards";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, FileText, GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-w-0 flex-1">
      <section className="relative isolate flex min-h-[min(760px,calc(100svh-72px))] items-center overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-5 py-20 text-white sm:px-10">
        <div aria-hidden="true" className="absolute -left-28 top-10 h-80 w-80 rounded-full bg-indigo-500/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-indigo-100 backdrop-blur">
              <GraduationCap size={16} /> Your study library, in one place
            </span>
            <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Prepare smarter.
              <span className="mt-2 block bg-gradient-to-r from-sky-300 to-violet-300 bg-clip-text text-transparent">Walk in confident.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Find past papers, practice questions, and exam guidance for the next step in your education.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/past-papers" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 font-semibold text-indigo-950 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-indigo-50">
                Explore past papers <ArrowRight size={18} />
              </Link>
              <Link href="/practice-questions" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 font-semibold text-white transition hover:bg-white/10">
                Practice questions
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2"><FileText size={16} className="text-sky-300" /> Curated resources</span>
              <span className="inline-flex items-center gap-2"><BookOpenCheck size={16} className="text-sky-300" /> Exam-focused learning</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-500/30 to-sky-400/20 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.08] p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-300">Study dashboard</p>
                  <h2 className="mt-1 text-xl font-bold">Your next goal</h2>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-400/20 text-indigo-100"><GraduationCap size={23} /></span>
              </div>
              <div className="space-y-3">
                {[
                  { icon: FileText, title: "Past papers", sub: "Learn from previous exams", color: "bg-sky-400/15 text-sky-200" },
                  { icon: BookOpenCheck, title: "Practice questions", sub: "Build confidence topic by topic", color: "bg-violet-400/15 text-violet-200" },
                  { icon: GraduationCap, title: "Exam information", sub: "Keep important details close", color: "bg-emerald-400/15 text-emerald-200" },
                ].map((item) => (
                  <div key={item.title} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/30 p-4">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${item.color}`}><item.icon size={21} /></span>
                    <div><p className="font-semibold">{item.title}</p><p className="mt-0.5 text-sm text-slate-400">{item.sub}</p></div>
                  </div>
                ))}
              </div>
              <p className="mt-6 border-t border-white/10 pt-5 text-center text-sm text-slate-400">A focused resource hub for every study session.</p>
            </div>
          </div>
        </div>
      </section>
      <div className="section">
        <WhatWeOffer />
      </div>
      <LatestCards />
    </div>
  );
}
