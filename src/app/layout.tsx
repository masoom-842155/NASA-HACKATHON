import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from '@clerk/nextjs';
import "./globals.css";
import BackgroundStars from "@/components/BackgroundStars";
import Navbar from "@/components/Navbar";
import ClientOnly from "@/components/ClientOnly";
import ToastProvider from "@/components/ToastProvider";
import UserInitializer from "@/components/UserInitializer";
import DraggableAIBot from "@/components/DraggableAIBot";
import { env } from "@/env";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NASA AI Bioscience Explorer",
  description: "AI-powered exploration of NASA bioscience research data for human space exploration",
  keywords: ["NASA", "AI", "Bioscience", "Space", "Research", "Exploration", "Machine Learning"],
  authors: [{ name: "NASA AI Explorer Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "NASA AI Bioscience Explorer",
    description: "AI-powered exploration of NASA bioscience research data for human space exploration",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "NASA AI Bioscience Explorer",
    description: "AI-powered exploration of NASA bioscience research data for human space exploration",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      publishableKey={env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
      signInUrl={env.NEXT_PUBLIC_CLERK_SIGN_IN_URL}
      signUpUrl={env.NEXT_PUBLIC_CLERK_SIGN_UP_URL}
      afterSignInUrl={env.NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL}
      afterSignUpUrl={env.NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL}
    >
      <html lang="en" className="dark" suppressHydrationWarning>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased bg-jet-black text-white min-h-screen`}
          suppressHydrationWarning
        >
          <ToastProvider>
            <UserInitializer />
            <ClientOnly fallback={<div className="fixed inset-0 overflow-hidden pointer-events-none z-0"><div className="absolute inset-0 starfield opacity-30" /></div>}>
              <BackgroundStars />
            </ClientOnly>
            <Navbar />
            <main className="relative z-10">
              {children}
            </main>
            <DraggableAIBot />
          </ToastProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
