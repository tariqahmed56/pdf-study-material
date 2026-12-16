export const dynamic = "force-dynamic";

import { fetchMaterials } from "@/app/lib/fetchMaterial";
import MaterialCard from "@/components/MaterialCard";
import { FileSearch } from "lucide-react";
import DataLoadError from "@/components/DataLoadError";

export default async function SyllabusPage() {
  const { data: materials, error: loadError } = await fetchMaterials("syllabus");

  return (
    <section className="section">
      <div className="mx-auto w-full max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Course outlines</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Syllabus</h1>
        <p className="mt-2 max-w-2xl text-base text-slate-500">Find the topics and course outlines you need to plan your preparation.</p>
        {loadError ? (
          <DataLoadError title="Syllabus files are temporarily unavailable" />
        ) : materials.length ? (
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {materials.map((pdf) => <MaterialCard data={pdf} key={pdf.id} />)}
          </div>
        ) : (
          <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <FileSearch className="mx-auto h-10 w-10 text-slate-400" />
            <h2 className="mt-4 text-lg font-bold text-slate-800">No syllabus files yet</h2>
            <p className="mt-1 text-sm text-slate-500">New syllabus documents will appear here once they are published.</p>
          </div>
        )}
      </div>
    </section>
  );
}
