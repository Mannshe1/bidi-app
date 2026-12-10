import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "./AuthProvider";

export const metadata: Metadata = {
  title: "BIDI - Le goût des bonnes adresses",
  description: "Le guide culinaire des bonnes adresses d'Ebolowa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased bg-[#F7F3EC] text-[#1F2420]">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}