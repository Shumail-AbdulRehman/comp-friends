import "../globals.css";
import type { Metadata } from "next";
import Proivder from "./Provider";

export const metadata: Metadata = {
  title: "DEVYARA Technologies",
  description:
    "DEVYARA Technologies delivers web development, mobile apps, AI automation, design, and growth-focused digital solutions.",
  icons: {
    icon: [
      {
        url: "/icon.png?v=devyara-2",
        type: "image/png",
        sizes: "512x512",
      },
      {
        url: "/favicon.ico?v=devyara-2",
        sizes: "any",
      },
    ],
    shortcut: "/favicon.ico?v=devyara-2",
    apple: "/icon.png?v=devyara-2",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="dark:bg-black">
        <Proivder>{children}</Proivder>
      </body>
    </html>
  );
}
