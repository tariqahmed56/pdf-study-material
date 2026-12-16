"use client";

import React, { useState } from "react";
import { Book, FileText, Info, Menu, X, LogIn, LogOut, LayoutDashboard, Bookmark, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabase } from "@/app/lib/supabaseClient";
import { useUser } from "@/hooks/useUser";

export default function Sidebar() {
  const { user, loading, setUser } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const pathname = usePathname();
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase();
  const userEmail = user?.email?.trim().toLowerCase();
  const isAdmin = user?.id === process.env.NEXT_PUBLIC_ADMIN_UID || user?.id === process.env.NEXT_PUBLIC_DEV_UID || Boolean(adminEmail && userEmail === adminEmail);

  const menuItems = [
    { icon: Book, label: "Practice questions", path: "/practice-questions" },
    { icon: FileText, label: "Past papers", path: "/past-papers" },
    { icon: Info, label: "Exam information", path: "/exam-info" },
    ...(user ? [{ icon: Bookmark, label: "Favorites", path: "/favorite" }] : []),
    ...(!user && !loading ? [{ icon: LogIn, label: "Sign in / Register", path: "/login" }] : []),
  ];

  const signOut = async () => {
    if (!supabase) {
      console.error("Cannot sign out because Supabase is not configured.");
      return;
    }
    setSigningOut(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
      setIsOpen(false);
    } catch (error) {
      console.error("Sign out failed:", error);
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <aside className="relative z-40 shrink-0">
      <div className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white p-4 shadow-xl transition-transform duration-300 lg:sticky lg:top-[65px] lg:h-[calc(100vh-65px)] lg:translate-x-0 lg:shadow-none ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-6 px-3 pt-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Study space</p>
          <p className="mt-1 text-lg font-extrabold text-slate-900">Explore resources</p>
        </div>
        <nav aria-label="Main navigation" className="space-y-1">
          {menuItems.map((item) => {
            const active = pathname === item.path || pathname.startsWith(item.path + "/");
            return (
              <Link
                href={item.path}
                key={item.path}
                onClick={() => setIsOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${active ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`}
              >
                <item.icon size={19} /> <span>{item.label}</span>
              </Link>
            );
          })}
          {isAdmin && (
            <Link href="/admin" onClick={() => setIsOpen(false)} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-indigo-700">
              <LayoutDashboard size={19} /> Admin dashboard
            </Link>
          )}
        </nav>

        {!loading && user && (
          <div className="absolute inset-x-4 bottom-5">
            <div className="mb-3 truncate rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">{user.email || "Signed in"}</div>
            <button onClick={signOut} disabled={signingOut} className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-60">
              {signingOut ? <LoaderCircle className="animate-spin" size={17} /> : <LogOut size={17} />}
              {signingOut ? "Signing out…" : "Sign out"}
            </button>
          </div>
        )}
      </div>

      {isOpen && <button type="button" aria-label="Close navigation menu" onClick={() => setIsOpen(false)} className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" />}
      <button type="button" aria-label={isOpen ? "Close navigation" : "Open navigation"} onClick={() => setIsOpen((value) => !value)} className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-900/25 transition hover:bg-indigo-700 lg:hidden">
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </aside>
  );
}
