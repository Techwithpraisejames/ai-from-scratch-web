import type { Metadata } from "next";
import { Space_Grotesk, Chakra_Petch } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const bodyFont = Space_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const displayFont = Chakra_Petch({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL("https://ai-from-scratch-for-beginners.vercel.app/"),
  title: { default: "AI From Scratch | Free AI and Machine Learning Course for Beginners", template: "%s | AI From Scratch" },
  description: "Learn artificial intelligence, machine learning, LLMs, prompt engineering, and neural networks with free video tutorials, Python projects, and interactive exercises.",
  openGraph: { title: "AI From Scratch: Free AI Course for Beginners", description: "Learn AI and machine learning through Python projects, video lessons, and interactive exercises.", type: "website" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${bodyFont.variable} ${displayFont.variable}`}><Header /><main>{children}</main><Footer /></body></html>;
}
