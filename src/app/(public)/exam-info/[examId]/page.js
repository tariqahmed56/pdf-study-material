export const dynamic = "force-dynamic";

import parse from "html-react-parser";
import { supabase } from "@/app/lib/supabaseClient";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DataLoadError from "@/components/DataLoadError";

export default async function ExamInfoDetailPage({ params }) {
  const { examId } = await params;
  let data = null;

  try {
    const result = await supabase
      .from("EXAM_INFO")
      .select("id,title,description,created_at")
      .eq("id", examId)
      .maybeSingle();

    if (result.error) throw result.error;
    data = result.data;
  } catch (error) {
    console.error("Could not load exam announcement:", {
      examId,
      message: error instanceof Error ? error.message : String(error),
      code: error?.code,
    });

    return (
      <section className="section">
        <div className="mx-auto w-full max-w-4xl">
          <DataLoadError title="This announcement is temporarily unavailable" />
        </div>
      </section>
    );
  }

  if (!data) notFound();

  return (
    <section className="section">
      <article className="mx-auto w-full max-w-4xl">
        <Link href="/exam-info" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800">
          <ArrowLeft size={16} /> All exam information
        </Link>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h1 className="mb-3 text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl">{data.title}</h1>
          <div className="editor-content !border-0 !p-0">{parse(data.description || "")}</div>
        </div>
      </article>
    </section>
  );
}
