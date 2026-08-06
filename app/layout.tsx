import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "../components/Navbar";
import SideMenu from "../components/SideMenu";
import AdminShell from "../components/AdminShell";
import Footer from "../components/Footer";
import ThemeProvider from "../components/ThemeProvider";
import AiAssistant from "../components/AiAssistant";
import { ClientSessionProvider } from "../components/ClientSessionProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KlinGhana",
  description: "Smart waste management - KlinGhana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme') || 'dark';
                document.documentElement.classList.remove('light', 'dark');
                document.documentElement.classList.add(theme);
              })()
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-full flex flex-col transition-colors duration-300`}
        style={{
          backgroundColor: 'var(--background)',
          color: 'var(--foreground)',
        }}
      >
        <ClientSessionProvider>
          <ThemeProvider>
            <Navbar />
            <main className="flex-1">
              <AdminShell>{children}</AdminShell>
            </main>
            <Footer />
            <AiAssistant />
          </ThemeProvider>
        </ClientSessionProvider>
      </body>
    </html>
  );
}
