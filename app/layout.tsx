import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import ModalProvider from "@/providers/modal-provider";
import ToasterProvider from "@/providers/toast-provider";
import { ThemeProvider } from "@/providers/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Admin Dashboard",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (

    <ClerkProvider afterSignOutUrl="/sign-in" appearance={{
      variables: {
        colorPrimary: "#6c47ff",
        colorForeground: "#18181b",
        colorMutedForeground: "#71717a",
        colorInput: "#fafafa",
        borderRadius: "0.75rem",
        fontFamily: "var(--font-geist-sans)",
        fontSize: "15px",
      },
      elements: {
        cardBox: "shadow-2xl shadow-purple-500/10 rounded-2xl border border-zinc-200/70",
        card: "bg-white/90 backdrop-blur-sm px-8 py-10",
        headerTitle: "text-2xl font-bold tracking-tight text-zinc-900",
        headerSubtitle: "text-zinc-500",
        socialButtonsBlockButton: "border-zinc-200 hover:bg-zinc-50 transition-colors",
        formFieldInput: "h-11 border-zinc-200 focus:border-[#6c47ff] focus:ring-2 focus:ring-[#6c47ff]/20 transition",
        formButtonPrimary: "h-11 bg-[#6c47ff] hover:bg-[#5a3ad6] shadow-md shadow-purple-500/25 normal-case text-sm font-semibold transition-all",
        footerActionLink: "text-[#6c47ff] hover:text-[#5a3ad6] font-semibold",
      },
    }}>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        suppressHydrationWarning
      >
        <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <ToasterProvider />
            <ModalProvider />
            {children}
          </ThemeProvider>
        </body>
      </html>

    </ClerkProvider>
  );
}