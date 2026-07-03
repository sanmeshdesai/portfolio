import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: { 
    default: "Sanmesh Desai | Full Stack Developer",
    template: "%s | Sanmesh Desai",
  },
  
  description: "Portfolio of Sanmesh Desai, a Full Stack Developer specializing in React, Next.js, Node.js, Express, MongoDB, and TypeScript. Explore my projects, skills, and journey into Generative AI.",
  
  keywords: [
    "Sanmesh Desai",
    "Full Stack Developer",
    "MERN Stack",
    "React",
    "Next.js",
    "Node.js",
    "Expres",
    "MongoDB",
    "TypeScript",
    "Tailwind CSS",
    "Portfolio",
    "Generative AI"
  ],

  authors: [{ name: "Sanmesh Desai" }],

  creator: "Sanmesh Desai",

  icons: {
    icon: "/favicon.ico",
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
