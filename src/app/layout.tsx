import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "Barber App — Agende nos melhores barbeiros",
  description:
    "Plataforma de agendamento de barbearias com reservas rápidas, avaliações e histórico.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} dark h-full antialiased`}>
      <body className="min-h-screen bg-[#0D0E10] text-white font-sans">
        <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col border-x border-[#26272B]/50 bg-[#141518] shadow-2xl">
          {children}
        </div>
        <Toaster theme="dark" position="top-center" richColors />
      </body>
    </html>
  );
}
