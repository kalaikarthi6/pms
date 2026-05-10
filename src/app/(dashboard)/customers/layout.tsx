import type { Metadata } from "next";
import "./customers.css";

export const metadata: Metadata = {
  title: "Customers — AUM Sol Corp PMS",
  description: "Manage customer records and profiles",
  robots: { index: false, follow: false },
};

export default function CustomersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
