import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./fonts.css";
import Navigation from "@/components/navigation/module";
import { PageProvider } from "@/contexts/pages-context";
import { startHeartbeatMonitor } from "@/lib/heartbeat-monitor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Devices Monitor App",
  description: "Web-app for accounting and monitoring hardware devices",
};

// HEARTBEAT CHECKER
startHeartbeatMonitor(5);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <PageProvider>

          <Navigation/>
          <main>
            {children}
          </main>

        </PageProvider>
        
      </body>
    </html>
  );
}
