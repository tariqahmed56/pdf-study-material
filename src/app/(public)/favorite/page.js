"use client";

import { supabase } from "@/app/lib/supabaseClient";
import { useUser } from "@/hooks/useUser";
import MaterialCard from "@/components/MaterialCard";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Bookmark, LoaderCircle } from "lucide-react";

export default function FavoritesPage() {
  const [favoritePDFs, setFavoritePDFs] = useState([]);
  const [loadingFavorites, setLoadingFavorites] = useState(true);
  const [error, setError] = useState("");
  const { user, loading: loadingUser } = useUser();

  useEffect(() => {
    let active = true;

    const loadFavorites = async () => {
      if (loadingUser) return;
      if (!user) {
        setLoadingFavorites(false);
        return;
      }

      setLoadingFavorites(true);
      setError("");
      const { data, error: queryError } = await supabase
        .from("book_marks")
        .select("PDF(id,title,subject,material_type,classes,chapter_name,created_at,downloadUrl)")
        .eq("user_id", user.id);

      if (!active) return;
      if (queryError) {
        console.error("Could not load favorites:", queryError);
        setError("Your favorites could not be loaded. Please try again.");
      } else {
        setFavoritePDFs((data ?? []).map((row) => row.PDF).filter(Boolean));
      }
      setLoadingFavorites(false);
    };

    loadFavorites();
    return () => { active = false; };
  }, [user, loadingUser]);

  return (
    <section className="section">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-7">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Your saved resources</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Favorites</h1>
        </div>

        {loadingUser || loadingFavorites ? (
          <div className="flex min-h-52 items-center justify-center"><LoaderCircle className="h-9 w-9 animate-spin text-indigo-600" /></div>
        ) : !user ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
            <Bookmark className="mx-auto h-10 w-10 text-indigo-500" />
            <h2 className="mt-4 text-lg font-bold text-slate-900">Sign in to view your favorites</h2>
            <p className="mt-1 text-sm text-slate-500">Save study materials and access them here later.</p>
            <Link href="/login" className="mt-5 inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">Sign in</Link>
          </div>
        ) : error ? (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>
        ) : favoritePDFs.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {favoritePDFs.map((pdf) => <MaterialCard data={pdf} key={pdf.id} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <Bookmark className="mx-auto h-10 w-10 text-slate-400" />
            <h2 className="mt-4 text-lg font-bold text-slate-800">No saved materials yet</h2>
            <p className="mt-1 text-sm text-slate-500">Use the bookmark icon on a material card to save it here.</p>
          </div>
        )}
      </div>
    </section>
  );
}
