import React from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-10 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600"><BookOpen size={19} /></span>
            Imtehan<span className="text-indigo-400">Gah</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">A focused library of past papers, practice questions, and exam resources to support your preparation.</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
          <Link href="/past-papers" className="transition hover:text-white">Past papers</Link>
          <Link href="/practice-questions" className="transition hover:text-white">Practice questions</Link>
          <Link href="/exam-info" className="transition hover:text-white">Exam information</Link>
          <Link href="/syllabus" className="transition hover:text-white">Syllabus</Link>
        </nav>
      </div>
      <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 px-4 pt-5 text-xs text-slate-500 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} ImtehanGah. All rights reserved.
      </div>
    </footer>
  );
}
