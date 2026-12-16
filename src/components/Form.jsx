"use client";

import { supabase } from "@/app/lib/supabaseClient";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { FileUp, LoaderCircle, CheckCircle2 } from "lucide-react";

export default function Form() {
  const [materialType, setMaterialType] = useState("");
  const [file, setFile] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState("");
  const [storagePath, setStoragePath] = useState("");
  const [uploadingFile, setUploadingFile] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleFileChange = async (event) => {
    const selected = event.target.files?.[0];
    if (!selected) return;

    if (selected.type !== "application/pdf" && !selected.name.toLowerCase().endsWith(".pdf")) {
      toast.error("Please choose a PDF file.");
      event.target.value = "";
      return;
    }
    if (selected.size > 25 * 1024 * 1024) {
      toast.error("The PDF must be smaller than 25 MB.");
      event.target.value = "";
      return;
    }

    setFile(selected);
    setDownloadUrl("");
    setStoragePath("");
    setUploadingFile(true);

    const safeName = selected.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const path = `${Date.now()}-${safeName}`;

    try {
      const { error } = await supabase.storage.from("PDFS").upload(path, selected, {
        contentType: "application/pdf",
        cacheControl: "31536000",
        upsert: false,
      });
      if (error) throw error;

      const { data } = supabase.storage.from("PDFS").getPublicUrl(path);
      setStoragePath(path);
      setDownloadUrl(data.publicUrl);
      toast.success("PDF uploaded successfully.");
    } catch (error) {
      console.error("PDF upload failed:", error);
      setFile(null);
      toast.error(error.message || "Could not upload the PDF. Please try again.");
    } finally {
      setUploadingFile(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;

    if (!downloadUrl || !storagePath) {
      toast.error("Upload a PDF before submitting the material.");
      return;
    }

    const form = new FormData(formElement);
    const classes = form.getAll("classes");
    if (!classes.length) {
      toast.error("Select at least one grade or exam.");
      return;
    }

    const material = {
      title: String(form.get("title") || "").trim(),
      subject: String(form.get("subject") || "").trim().toLowerCase(),
      material_type: materialType,
      chapter_name: materialType === "practice-questions" ? String(form.get("chapter_name") || "").trim() : null,
      classes,
      downloadUrl,
    };

    if (!material.title || !material.subject || !materialType) {
      toast.error("Complete all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("PDF").insert(material);
      if (error) throw error;

      toast.success("Study material published.");
      formElement.reset();
      setMaterialType("");
      setFile(null);
      setDownloadUrl("");
      setStoragePath("");
    } catch (error) {
      console.error("Material save failed:", error);
      toast.error(error.message || "Could not save the material. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Admin workspace</p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">Add study material</h1>
        <p className="mt-1 text-sm text-slate-500">Upload a PDF and add the details students will use to find it.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="title" className="label-style">Material title</label>
          <input id="title" name="title" required maxLength={160} placeholder="e.g. MDCAT Biology Past Paper 2025" className="input" />
        </div>

        <div>
          <label htmlFor="subject" className="label-style">Subject</label>
          <input id="subject" name="subject" required placeholder="e.g. Biology, Mathematics" className="input" />
        </div>

        <div>
          <label htmlFor="material_type" className="label-style">Material type</label>
          <select id="material_type" name="material_type" required value={materialType} onChange={(event) => setMaterialType(event.target.value)} className="input bg-white">
            <option value="" disabled>Select material type</option>
            <option value="past-papers">Past papers</option>
            <option value="practice-questions">Practice questions</option>
            <option value="syllabus">Syllabus</option>
          </select>
        </div>

        {materialType === "practice-questions" && (
          <div className="sm:col-span-2">
            <label htmlFor="chapter_name" className="label-style">Chapter name</label>
            <input id="chapter_name" name="chapter_name" required placeholder="Enter chapter name" className="input" />
          </div>
        )}
      </div>

      <fieldset>
        <legend className="label-style">Available for</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {["Grade 11", "Grade 12", "MDCAT", "ECAT", "SAT"].map((value) => (
            <label key={value} className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/50">
              <input type="checkbox" name="classes" value={value} className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
              {value}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="file-upload" className="label-style">PDF file <span className="font-normal text-slate-400">(maximum 25 MB)</span></label>
        <label htmlFor="file-upload" className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-9 text-center transition hover:border-indigo-400 hover:bg-indigo-50/50">
          {uploadingFile ? <LoaderCircle className="h-8 w-8 animate-spin text-indigo-600" /> : file && downloadUrl ? <CheckCircle2 className="h-8 w-8 text-emerald-600" /> : <FileUp className="h-8 w-8 text-indigo-600" />}
          <span className="mt-3 text-sm font-semibold text-slate-800">{uploadingFile ? "Uploading PDF…" : file && downloadUrl ? file.name : "Choose a PDF to upload"}</span>
          <span className="mt-1 text-xs text-slate-500">{file && downloadUrl ? "Ready to publish" : "PDF format only"}</span>
          <input id="file-upload" type="file" accept="application/pdf,.pdf" onChange={handleFileChange} disabled={uploadingFile || submitting} className="sr-only" />
        </label>
      </div>

      <button type="submit" disabled={uploadingFile || submitting || !downloadUrl} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:opacity-50">
        {submitting ? <><LoaderCircle size={18} className="animate-spin" /> Publishing…</> : "Publish study material"}
      </button>
    </form>
  );
}
