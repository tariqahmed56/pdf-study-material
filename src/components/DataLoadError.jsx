"use client";

import React from "react";
import { RefreshCw, WifiOff } from "lucide-react";

export default function DataLoadError({ title = "Resources temporarily unavailable", message = "We couldn't connect to the study library. Please refresh the page in a moment." }) {
  return (
    <div role="alert" className="mt-7 rounded-2xl border border-amber-200 bg-amber-50/70 px-6 py-12 text-center">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white text-amber-700 shadow-sm">
        <WifiOff size={23} />
      </span>
      <h2 className="mt-4 text-lg font-bold text-slate-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">{message}</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        <RefreshCw size={15} /> Try again
      </button>
    </div>
  );
}
