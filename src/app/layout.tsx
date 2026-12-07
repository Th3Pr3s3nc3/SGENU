import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SGENU | Shakirah Girl Empowerment Network UG",
  description:
    "Empowering vulnerable teenage mothers, adolescent girls, and youth across Uganda through education, healthcare, menstrual hygiene support, and economic empowerment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#1e1320] antialiased">
        {children}
      </body>
    </html>
  );
}
