import type { Metadata } from "next";
import { CartProvider } from "@/components/Cart/CartContext";
import { SearchProvider } from "@/components/SearchContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "DevShop - Mini E-commerce",
  description: "Um e-commerce funcional para desenvolvedores",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="flex flex-col min-h-screen bg-slate-900 pt-16">
        <CartProvider>
          <SearchProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </SearchProvider>
        </CartProvider>
      </body>
    </html>
  );
}
