"use client";

import React from "react";
import DownloadButton from "./DownloadButton";
import BookMark from "./BookMark";
import { formatSupabaseDate } from "@/hooks/formatDateFromSupabase";
import { FileText, CalendarDays } from "lucide-react";

export default function MaterialCard({ data }) {
  const classes = Array.isArray(data.classes) ? data.classes : [];

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5">
      <div className="relative mb-4 flex items-start gap-3 pr-10">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
          <FileText size={22} />
        </span>
        <div className="min-w-0">
          <h2 className="line-clamp-2 text-lg font-bold leading-snug text-slate-900">{data.title}</h2>
          <p className="mt-1 text-sm font-medium capitalize text-indigo-600">{data.subject || "General"} · {(data.material_type || "").replaceAll("-", " ")}</p>
        </div>
        <BookMark pdfId={data.id} />
      </div>
      <div className="flex-1 space-y-2 text-sm text-slate-600">
        <p><span className="font-semibold text-slate-800">For:</span> {classes.length ? classes.join(", ") : "All students"}</p>
        {data.chapter_name && <p><span className="font-semibold text-slate-800">Chapter:</span> {data.chapter_name}</p>}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <CalendarDays size={14} /> {formatSupabaseDate(data.created_at)}
        </span>
        <DownloadButton url={data.downloadUrl} title={data.title} />
      </div>
    </article>
  );
}
