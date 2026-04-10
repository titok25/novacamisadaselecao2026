/**
 * Home - Página principal com produto Camisa Seleção Brasileira 2026/27 II (Concept)
 * Supreme Sports Replica
 */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductPage from "@/components/ProductPage";
import ProductCarousel from "@/components/ProductCarousel";
import { mainProduct, relatedProducts } from "@/data/products";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <ProductPage product={mainProduct} />
        <ProductCarousel products={relatedProducts} title="Você também pode gostar" />
      </main>
      <Footer />
    </div>
  );
}
