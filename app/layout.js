import { Jost } from "next/font/google";
import "./globals.css";

// Light geometric sans; variable font so 300/400/500 all come from one file.
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: { default: "Aureve", template: "%s · Aureve" },
  description: "Aureve",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jost.variable} h-full`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
