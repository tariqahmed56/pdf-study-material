import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "../globals.css";
import Sidebar from "@/components/Sidebar";
import { UserProvider } from "@/hooks/useUser";
import { Roboto, Inter } from "next/font/google";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-roboto" });
const inter = Inter({ subsets: ["latin"], weight: ["300", "600"], variable: "--font-inter" });

export const metadata = {
  title: "ImtehanGah",
  description: "ImtehanGah provides past papers, practice questions, and study resources for MDCAT, ECAT, and SAT.",
};

export default function PublicLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable}`}>
      <body>
        <UserProvider>
          <Navbar />
          <main className="relative flex min-h-[70vh]">
            <Sidebar />
            {children}
          </main>
          <Footer />
        </UserProvider>
      </body>
    </html>
  );
}
