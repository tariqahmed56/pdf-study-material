"use client";

import React, { useState } from "react";
import { Download, LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";

export default function DownloadButton({ url, title = "study-material.pdf" }) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!url) {
      toast.error("This file is not available yet.");
      return;
    }

    setDownloading(true);
    try {
      // Let the browser handle public Supabase storage downloads directly.
      const anchor = document.createElement("a");
      const fileUrl = new URL(url);
      fileUrl.searchParams.set("download", title.toLowerCase().endsWith(".pdf") ? title : `${title}.pdf`);
      anchor.href = fileUrl.toString();
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.download = title.toLowerCase().endsWith(".pdf") ? title : `${title}.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    } catch (error) {
      console.error("Download failed:", error);
      toast.error("Could not open this PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={downloading || !url}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {downloading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
      {downloading ? "Opening…" : "Download PDF"}
    </button>
  );
}
