export const dynamic = "force-dynamic";

import { fetchMaterials } from "@/app/lib/fetchMaterial";
import Filters from "@/components/Filters";
import MaterialCard from "@/components/MaterialCard";
import { Exams, Grades } from "@/constants";
import { FileSearch } from "lucide-react";
import DataLoadError from "@/components/DataLoadError";

export default async function PracticeQuestionsPage({ searchParams }) {
  const params = await searchParams;
  const className = params?.classes?.trim() || "";
  const subject = params?.subject?.trim() || "";
  const { data: materials, error: loadError } = await fetchMaterials("practice-questions", { className, subject });

  return (
    <section className="section">
      <div className="mx-auto w-full max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Build your confidence</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Practice questions</h1>
        <p className="mt-2 max-w-2xl text-base text-slate-500">Strengthen your understanding with focused questions for your grade, exam, and subject.</p>
        <Filters Grades={Grades} Exams={Exams} />
        {loadError ? (
          <DataLoadError title="Practice questions are temporarily unavailable" />
        ) : materials.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {materials.map((pdf) => <MaterialCard data={pdf} key={pdf.id} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <FileSearch className="mx-auto h-10 w-10 text-slate-400" />
            <h2 className="mt-4 text-lg font-bold text-slate-800">No practice materials found</h2>
            <p className="mt-1 text-sm text-slate-500">Try a different combination or clear the filters.</p>
          </div>
        )}
      </div>
    </section>
  );
}
