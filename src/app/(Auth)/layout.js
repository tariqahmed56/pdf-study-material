import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { UserProvider } from "@/hooks/useUser";
import "../globals.css";

export const metadata = {
  title: "ImtehanGah Login",
  description: "Sign in to save and manage your study materials on ImtehanGah.",
};

export default function AuthLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <UserProvider>
          <Navbar />
          {children}
          <Footer />
        </UserProvider>
      </body>
    </html>
  );
}
