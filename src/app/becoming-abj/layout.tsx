import type { Metadata } from "next";
import { Anton } from "next/font/google";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "BECOMING Abuja — Physical Masterclass with Joseph Adeniran",
  description:
    "Join Joseph Adeniran in Abuja on Saturday, 5th December 2026 at 10:00 AM WAT for the BECOMING Physical Masterclass. Attendance is free — registration required.",
  openGraph: {
    title: "BECOMING Abuja — Physical Masterclass with Joseph Adeniran",
    description:
      "Saturday, 5th December 2026 • 10:00 AM WAT • Attendance is Free (Registration Required).",
    images: ["/PHYSICAL MASTERCLASS.png"],
  },
};

export default function BecomingAbjLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={anton.variable}>{children}</div>;
}

