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
    if (loading) return;
    if (!user) {
      toast.info("Sign in to save favorites.");
      return;
    }
    if (saving || saved) return;

    setSaving(true);
    const { error } = await supabase
      .from("book_marks")
      .upsert({ pdf_id: pdfId, user_id: user.id }, { onConflict: "pdf_id,user_id", ignoreDuplicates: true });

    if (error) {
      console.error("Bookmark failed:", error);
      toast.error("Could not save this favorite.");
    } else {
      setSaved(true);
      toast.success("Added to favorites.");
    }
    setSaving(false);
  };

  return (
    <button
      type="button"
      onClick={handleBookmark}
      disabled={loading || saving}
      aria-label={saved ? "Saved to favorites" : "Add to favorites"}
      title={saved ? "Saved" : "Add to favorites"}
      className="absolute right-4 top-4 rounded-full p-2 text-indigo-600 transition hover:bg-indigo-50 disabled:opacity-50"
    >
      <Bookmark size={21} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
