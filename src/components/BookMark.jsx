"use client";

import { supabase } from "@/app/lib/supabaseClient";
import { useUser } from "@/hooks/useUser";
import { Bookmark } from "lucide-react";
import React, { useState } from "react";
import { toast } from "react-toastify";

export default function BookMark({ pdfId }) {
  const { user, loading } = useUser();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleBookmark = async () => {
    if (loading || saving || saved) return;
    if (!user) {
      toast.info("Sign in to save favorites.");
      return;
    }

    if (!supabase) {
      toast.error("Favorites are unavailable because the database is not configured.");
      return;
    }

    setSaving(true);
    try {
      // Check before inserting so this works even when the table has no
      // composite unique constraint configured for upsert.
      const { data: existing, error: lookupError } = await supabase
        .from("book_marks")
        .select("pdf_id")
        .eq("pdf_id", pdfId)
        .eq("user_id", user.id)
        .limit(1)
        .maybeSingle();

      if (lookupError) throw lookupError;

      if (!existing) {
        const { error: insertError } = await supabase
          .from("book_marks")
          .insert({ pdf_id: pdfId, user_id: user.id });
        if (insertError) throw insertError;
      }

      setSaved(true);
      toast.success(existing ? "Already in your favorites." : "Added to favorites.");
    } catch (error) {
      console.error("Bookmark failed:", error);
      toast.error("Could not save this favorite.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBookmark}
      disabled={loading || saving || saved}
      aria-label={saved ? "Saved to favorites" : "Add to favorites"}
      title={saved ? "Saved" : "Add to favorites"}
      className="absolute right-4 top-4 rounded-full p-2 text-indigo-600 transition hover:bg-indigo-50 disabled:opacity-50"
    >
      <Bookmark size={21} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
