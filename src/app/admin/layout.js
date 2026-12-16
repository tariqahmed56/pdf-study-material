import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import AdminGuard from "@/components/AdminGuard";
import { UserProvider } from "@/hooks/useUser";
import Link from "next/link";
import "../globals.css";

export const metadata = {
  title: "ImtehanGah Admin",
  description: "Manage study materials and exam information.",
};

export default function AdminLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <UserProvider>
          <Navbar />
          <AdminGuard>
            <nav aria-label="Admin navigation" className="mx-auto my-4 flex w-fit max-w-[calc(100%-2rem)] flex-wrap justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 text-sm font-semibold shadow-sm">
              <Link href="/admin" className="rounded-xl px-4 py-2 text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700">Dashboard</Link>
              <Link href="/admin/addpdf" className="rounded-xl px-4 py-2 text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700">Add material</Link>
              <Link href="/admin/addexaminfo" className="rounded-xl px-4 py-2 text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700">Exam information</Link>
            </nav>
            {children}
          </AdminGuard>
          <Footer />
        </UserProvider>
      </body>
    </html>
  );
}
