import Link from "next/link";
import { FileText, BookOpen, ClipboardCheck, ArrowUpRight } from "lucide-react";

const offers = [
  {
    title: "Past papers",
    description: "Get familiar with exam formats, question styles, and time management by working through previous papers.",
    buttonText: "Browse papers",
    link: "/past-papers",
    icon: ClipboardCheck,
    accent: "bg-violet-50 text-violet-700",
  },
  {
    title: "Practice questions",
    description: "Strengthen your understanding with focused questions for MDCAT, ECAT, SAT, and board subjects.",
    buttonText: "Start practicing",
    link: "/practice-questions",
    icon: BookOpen,
    accent: "bg-sky-50 text-sky-700",
  },
  {
    title: "Syllabus",
    description: "Keep track of the topics you need to cover and plan your preparation with clear course outlines.",
    buttonText: "View syllabus",
    link: "/syllabus",
    icon: FileText,
    accent: "bg-emerald-50 text-emerald-700",
  },
];

export default function WhatWeOffer() {
  return (
    <section className="w-full py-12 sm:py-16" id="what-we-offer">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Everything in one place</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Make every study session count</h2>
          <p className="mt-3 text-base leading-7 text-slate-500">Find the right resource for wherever you are in your preparation.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {offers.map(({ title, description, buttonText, link, icon: Icon, accent }) => (
            <article key={title} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5">
              <span className={\`grid h-12 w-12 place-items-center rounded-2xl \${accent}\`}><Icon size={24} /></span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{description}</p>
              <Link href={link} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800">
                {buttonText} <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
