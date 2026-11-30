import { Geist, Geist_Mono } from "next/font/google";
import { BranchProvider } from "@/components/providers/BranchProvider";
import { DeviceProvider } from "@/components/providers/DeviceProvider";
import { DocumentationProvider } from "@/components/providers/DocumentationProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "INFRADEX | Infrastructure Documentation",
  description:
    "Sistem dokumentasi infrastruktur jaringan dan server.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <BranchProvider>
          <DeviceProvider>
            <DocumentationProvider>
              {children}
            </DocumentationProvider>
          </DeviceProvider>
        </BranchProvider>
      </body>
    </html>
  );
}