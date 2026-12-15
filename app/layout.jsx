import { Inter } from "next/font/google";
import "./globals.css";
import { META } from "./content";
import { SITE_URL } from "./orbix.config";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: META.title,
  description: META.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/",
    siteName: "Orbix by Vyntra Orbit",
    title: META.title,
    description: META.description,
    images: [{ url: "/og.png", width: 1080, height: 1350, alt: "Orbix · CRM con agente de IA" }],
  },
  twitter: { card: "summary_large_image", title: META.title, description: META.description, images: ["/og.png"] },
  robots: { index: true, follow: true },
};

// Aplica el tema guardado antes de pintar, para que no parpadee al recargar en modo oscuro.
const themeScript = `try{if(localStorage.getItem("orbix-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="es-CO" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
