"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LoaderCircle, ShieldAlert } from "lucide-react";
import { useUser } from "@/hooks/useUser";

export default function AdminGuard({ children }) {
  const { user, loading } = useUser();
  const router = useRouter();
  const allowedIds = [process.env.NEXT_PUBLIC_ADMIN_UID, process.env.NEXT_PUBLIC_DEV_UID].filter(Boolean);
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase();
  const userEmail = user?.email?.trim().toLowerCase();
  const authorized = Boolean(user && (allowedIds.includes(user.id) || (adminEmail && userEmail === adminEmail)));

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center gap-3 text-sm font-medium text-slate-500">
        <LoaderCircle className="h-5 w-5 animate-spin text-indigo-600" />
        Checking admin access…
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-center justify-center px-5 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-50 text-amber-600"><ShieldAlert size={28} /></span>
        <h1 className="mt-5 text-2xl font-extrabold text-slate-900">Admin access required</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">This account does not have permission to manage study materials.</p>
        <Link href="/" className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">Back to home</Link>
      </div>
    );
  }

  return children;
}
