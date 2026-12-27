import type { Metadata } from "next";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PageReveal } from "@/components/site/PageReveal";
import { ScrollProgress } from "@/components/site/ScrollProgress";

export const metadata: Metadata = {
  title: "Abdul Ahad | Software Engineer",
  description:
    "Portfolio of Abdul Ahad, a full-stack software engineer building Next.js, Node and PostgreSQL products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className="antialiased">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <PageReveal />
        <div className="ambient" aria-hidden="true"><i /><i /></div>
        <ScrollProgress />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
