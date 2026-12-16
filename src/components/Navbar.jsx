"use client";

import React from "react";
import { BookOpen, LogIn } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/hooks/useUser";

export default function Navbar() {
  const { user, loading } = useUser();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="ImtehanGah home" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20 transition group-hover:-rotate-3">
            <BookOpen size={22} />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">Imtehan<span className="text-indigo-600">Gah</span></span>
        </Link>
        {!loading && !user && (
          <Link href="/login" className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-100">
            <LogIn size={17} /> Sign in
          </Link>
        )}
      </div>
    </header>
  );
}
