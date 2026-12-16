export const dynamic = "force-dynamic";

import { supabase } from "@/app/lib/supabaseClient";
import { formatSupabaseDate } from "@/hooks/formatDateFromSupabase";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import DataLoadError from "@/components/DataLoadError";

export default async function ExamInfoPage() {
  let data = [];
  let loadError = false;

  try {
    const result = await supabase
      .from("EXAM_INFO")
      .select("id,title,created_at")
      .order("created_at", { ascending: false });

    if (result.error) throw result.error;
    data = result.data ?? [];
  } catch (error) {
    loadError = true;
    console.error("Could not load exam information:", {
      message: error instanceof Error ? error.message : String(error),
      code: error?.code,
    });
  }

  return (
    <section className="section">
      <div className="mx-auto w-full max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Stay informed</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Exam information</h1>
        <p className="mt-2 max-w-2xl text-base text-slate-500">Important announcements, dates, and guidance for upcoming exams.</p>
        {loadError ? <DataLoadError title="Exam information is temporarily unavailable" /> : <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {(data ?? []).map((exam) => (
            <article key={exam.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-slate-400"><CalendarDays size={14} /> {formatSupabaseDate(exam.created_at)}</p>
              <h2 className="mt-3 text-xl font-bold text-slate-900">{exam.title}</h2>
              <Link href={`/exam-info/${exam.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800">
                Read announcement <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>}
        {!loadError && !data.length && <p className="mt-8 rounded-xl bg-white p-8 text-center text-slate-500">No exam announcements have been published yet.</p>}
      </div>
    </section>
  );
}
