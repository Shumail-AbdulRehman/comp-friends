"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Lines from "@/components/Lines";
import ScrollToTop from "@/components/ScrollToTop";
import ViewportReveal from "@/components/ViewportReveal";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Lines />
      <Header />
      <ViewportReveal />
      {children}
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
}
