import { supabase } from "@/app/lib/supabaseClient";
import MaterialCard from "./MaterialCard";

export default async function LatestCards() {
  let data = [];

  try {
    const result = await supabase
      .from("PDF")
      .select("id,title,subject,material_type,classes,chapter_name,created_at,downloadUrl")
      .order("created_at", { ascending: false })
      .limit(3);

    if (result.error) throw result.error;
    data = result.data ?? [];
  } catch (error) {
    console.error("Could not load latest study materials:", {
      message: error instanceof Error ? error.message : String(error),
      code: error?.code,
    });
    return null;
  }

  if (!data.length) return null;

  return (
    <section className="w-full bg-slate-50/80 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Fresh resources</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Recently uploaded</h2>
          <p className="mt-2 text-slate-500">The latest resources added to your study library.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.map((pdf) => <MaterialCard data={pdf} key={pdf.id} />)}
        </div>
      </div>
    </section>
  );
}
