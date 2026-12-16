export const dynamic = "force-dynamic";

import { fetchMaterials } from "@/app/lib/fetchMaterial";
import Filters from "@/components/Filters";
import MaterialCard from "@/components/MaterialCard";
import { Exams, Grades } from "@/constants";
import { FileSearch } from "lucide-react";
import DataLoadError from "@/components/DataLoadError";

export default async function PastPapersPage({ searchParams }) {
  const params = await searchParams;
  const className = params?.classes?.trim() || "";
  const { data: materials, error: loadError } = await fetchMaterials("past-papers", { className });

  return (
    <section className="section">
      <div className="mx-auto w-full max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Study library</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Past papers</h1>
        <p className="mt-2 max-w-2xl text-base text-slate-500">Browse previous exam papers and use them to understand the format and test your preparation.</p>
        <Filters Grades={Grades} Exams={Exams} showSubjectFilter={false} />
        {loadError ? (
          <DataLoadError title="Past papers are temporarily unavailable" />
        ) : materials.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {materials.map((pdf) => <MaterialCard data={pdf} key={pdf.id} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <FileSearch className="mx-auto h-10 w-10 text-slate-400" />
            <h2 className="mt-4 text-lg font-bold text-slate-800">No past papers found</h2>
            <p className="mt-1 text-sm text-slate-500">Try another grade or clear the filter to see all available papers.</p>
          </div>
        )}
      </div>
    </section>
  );
}
