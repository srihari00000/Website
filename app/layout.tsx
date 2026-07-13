import type { Metadata } from "next";
import "./global.css";
import Navbar from "@/components/layout/Navbar";
import ParticleField from "@/components/layout/ParticleField";
import SmoothScroll from "@/components/layout/SmoothScroll";
import PageTransition from "@/components/layout/PageTransition";

export const metadata: Metadata = {
  title: "VS Creation Events | Precision in Spectacle",
  description:
    "Luxury event planning meets technical mastery. We craft immersive environments where sound, light, and motion converge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-body-md text-body-md bg-background text-on-background selection:bg-secondary selection:text-on-secondary antialiased">
        <Navbar />
        <ParticleField />
        <SmoothScroll>
          <main>
            <PageTransition>{children}</PageTransition>
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
