"use client";

import React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";

export default function Filters({ Grades = [], Exams = [], showSubjectFilter = true }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selectedClass = searchParams.get("classes") ?? "";
  const selectedSubject = searchParams.get("subject") ?? "";

  const updateFilter = (name, value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(name, value);
    else params.delete(name);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <div className="mx-auto flex w-full flex-col items-stretch gap-3 py-5 sm:flex-row sm:flex-wrap sm:items-center">
      <label className="sr-only" htmlFor="class-filter">Filter by grade or exam</label>
      <select
        id="class-filter"
        name="classes"
        value={selectedClass}
        onChange={(event) => updateFilter("classes", event.target.value)}
        className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 sm:min-w-56"
      >
        <option value="">All grades and exams</option>
        {[...Grades, ...Exams].map((grade) => <option key={grade} value={grade}>{grade}</option>)}
      </select>

      {showSubjectFilter && (
        <>
          <label className="sr-only" htmlFor="subject-filter">Filter by subject</label>
          <select
            id="subject-filter"
            name="subject"
            value={selectedSubject}
            onChange={(event) => updateFilter("subject", event.target.value)}
            className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 sm:min-w-52"
          >
            <option value="">All subjects</option>
            {["math", "physics", "chemistry", "zoology", "botany", "english"].map((subject) => (
              <option key={subject} value={subject}>{subject[0].toUpperCase() + subject.slice(1)}</option>
            ))}
          </select>
        </>
      )}

      {(selectedClass || selectedSubject) && (
        <button
          type="button"
          onClick={() => router.replace(pathname, { scroll: false })}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <RotateCcw size={16} /> Clear filters
        </button>
      )}
    </div>
  );
}
