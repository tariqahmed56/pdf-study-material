import Link from "next/link";
import { FilePlus2, Megaphone, BookOpenCheck, ArrowRight } from "lucide-react";

export default function AdminDashboard() {
  const actions = [
    {
      title: "Add study material",
      description: "Upload a PDF and publish it to the past papers, practice, or syllabus library.",
      href: "/admin/addpdf",
      icon: FilePlus2,
    },
    {
      title: "Publish exam information",
      description: "Create announcements, exam guidance, and important updates for students.",
      href: "/admin/addexaminfo",
      icon: Megaphone,
    },
  ];

  return (
    <section className="section">
      <div className="mx-auto w-full max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Admin workspace</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Dashboard</h1>
        <p className="mt-2 text-base text-slate-500">Manage the resources students see on ImtehanGah.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {actions.map(({ title, description, href, icon: Icon }) => (
            <Link key={href} href={href} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><Icon size={23} /></span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600">Open <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 text-sm text-indigo-900">
          <BookOpenCheck className="mt-0.5 shrink-0" size={19} />
          <p>Uploaded materials appear in the public study library after they are saved successfully.</p>
        </div>
      </div>
    </section>
  );
}
