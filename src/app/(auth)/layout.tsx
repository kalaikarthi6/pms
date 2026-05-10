// app/(auth)/layout.tsx
// Layout for authentication pages (login, forgot password, etc.)

import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "../globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Sign In | AUM Sol Corp – Property Management System",
  description:
    "Secure sign-in portal for AUM Sol Corp Property Management System. Admin and Customer role-based access.",
  robots: { index: false, follow: false }, // Don't index auth pages
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${geist.variable} antialiased bg-[#ede8de] min-h-screen`}>
      {/* Auth pages have no nav/sidebar — just the centered form */}
      {children}
    </div>
  );
}