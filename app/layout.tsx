import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Proposta Comercial — GrowDoc Program 2.0",
  description: "Marketing médico completo: tráfego pago em 1 plataforma, landing page, CRM e muito mais.",
  icons: {
    icon: "/images/favicon.png",
    shortcut: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#131515] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
