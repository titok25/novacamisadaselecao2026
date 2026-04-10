/**
 * ProductCarousel - Carrossel de produtos relacionados
 * Supreme Sports Replica
 * Exibe produtos recomendados com scroll horizontal e navegação
 */
import { useRef } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product, formatPrice } from "@/data/products";

interface ProductCarouselProps {
  products: Product[];
  title?: string;
}

export default function ProductCarousel({ products, title = "Você também pode gostar" }: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 280;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="mt-12 mb-8">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const discountPercent = Math.round(
    ((product.comparePrice - product.price) / product.comparePrice) * 100
  );

  return (
    <Link href={`/produto/${product.handle}`}>
      <div className="flex-shrink-0 w-[220px] group cursor-pointer">
        {/* Imagem */}
        <div className="relative bg-gray-50 rounded-xl overflow-hidden aspect-square mb-3">
          <img 
            src={product.images[0]} 
            alt={product.title}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
          {/* Badge de desconto */}
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">
            -{discountPercent}%
          </div>
          {/* Badges especiais */}
          {product.isJogador && (
            <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded">
              JOGADOR
            </div>
          )}
          {product.isFeminina && (
            <div className="absolute bottom-2 left-2 bg-pink-500 text-white text-xs font-bold px-2 py-0.5 rounded">
              FEMININA
            </div>
          )}
        </div>

        {/* Informações */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 leading-tight mb-2 group-hover:text-green-700 transition-colors line-clamp-2">
            {product.title}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.comparePrice)}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-0.5">
            12x de {formatPrice(product.price / 12)}
          </p>
        </div>
      </div>
    </Link>
  );
}
