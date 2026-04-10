/**
 * ProductDetail - Página individual de produto do carrossel
 * Supreme Sports Replica
 */
import { useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductPage from "@/components/ProductPage";
import ProductCarousel from "@/components/ProductCarousel";
import { relatedProducts, mainProduct } from "@/data/products";

export default function ProductDetail() {
  const params = useParams<{ handle: string }>();
  const handle = params.handle;

  // Buscar produto pelo handle
  const allProducts = [mainProduct, ...relatedProducts];
  const product = allProducts.find(p => p.handle === handle);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Produto não encontrado</h1>
            <a href="/" className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
              Voltar à loja
            </a>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Produtos relacionados (excluindo o atual)
  const related = allProducts.filter(p => p.handle !== handle).slice(0, 8);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <ProductPage product={product} />
        <ProductCarousel products={related} title="Você também pode gostar" />
      </main>
      <Footer />
    </div>
  );
}
