/**
 * ProductPage - Réplica fiel da página de produto da Supreme Sports
 * Inclui: galeria de imagens, seleção de tamanho, personalização, preço, botão de compra,
 * formas de pagamento, frete, garantias, descrição e avaliações
 */
import { useState } from "react";
import { Star, Shield, Truck, CheckCircle, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { Product, formatPrice, reviews } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import PersonalizationModal from "./PersonalizationModal";
import CartDrawer from "./CartDrawer";

interface ProductPageProps {
  product: Product;
}

export default function ProductPage({ product }: ProductPageProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [personalize, setPersonalize] = useState(false);
  const [personalizationModalOpen, setPersonalizationModalOpen] = useState(false);
  const [personalizationData, setPersonalizationData] = useState<{ name: string; number: string } | null>(null);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "reviews">("description");
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const { addItem, removeItem, updateQuantity, items, subtotalPrice, discountAmount, totalPrice, promoMessage } = useCart();

  const currentPrice = personalize 
    ? product.price + 3000 
    : product.price;

  const installmentPrice = currentPrice / 12;

  const handlePersonalizeClick = () => {
    if (!selectedSize) {
      toast.error("Por favor, selecione um tamanho primeiro!");
      return;
    }
    setPersonalizationModalOpen(true);
  };

  const handlePersonalizationConfirm = (name: string, number: string) => {
    setPersonalizationData({ name, number });
    setPersonalize(true);
    toast.success("Personalização configurada!", {
      description: `${name} #${number}`,
    });
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Por favor, selecione um tamanho!");
      return;
    }
    if (personalize && !personalizationData) {
      toast.error("Por favor, configure a personalização!");
      return;
    }
    addItem({
      id: product.id,
      title: product.title,
      price: currentPrice,
      image: product.images[0],
      size: selectedSize,
      personalize,
      personalizationName: personalizationData?.name,
      personalizationNumber: personalizationData?.number,
    });
    toast.success("Produto adicionado ao carrinho!", {
      description: `${product.title} - Tamanho ${selectedSize}${personalizationData ? ` - ${personalizationData.name} #${personalizationData.number}` : ""}`,
    });
    setCartDrawerOpen(true);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="text-xs text-gray-500 mb-4">
        <span>Início</span> / <span>Seleções</span> / <span className="text-gray-800">{product.title}</span>
      </nav>

      {/* Badge oferta relâmpago */}
      {product.badge && (
        <div className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded mb-4">
          {product.badge}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Galeria de imagens */}
        <div className="relative">
          {/* Imagem principal */}
          <div className="relative bg-gray-50 rounded-lg overflow-hidden aspect-square">
            <img 
              src={product.images[selectedImage]} 
              alt={product.title}
              className="w-full h-full object-contain cursor-zoom-in"
              onClick={() => setZoomOpen(true)}
            />
            
            {/* Botão de zoom */}
            <button 
              onClick={() => setZoomOpen(true)}
              className="absolute bottom-3 right-3 bg-white/80 hover:bg-white p-2 rounded-full shadow transition-all"
            >
              <ZoomIn size={18} className="text-gray-700" />
            </button>

            {/* Navegação de imagens */}
            {product.images.length > 1 && (
              <>
                <button 
                  onClick={() => setSelectedImage(prev => (prev - 1 + product.images.length) % product.images.length)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1.5 rounded-full shadow"
                >
                  <ChevronLeft size={18} />
                </button>
                <button 
                  onClick={() => setSelectedImage(prev => (prev + 1) % product.images.length)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1.5 rounded-full shadow"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {product.thumbnails.length > 1 && (
            <div className="flex gap-2 mt-3">
              {product.thumbnails.map((thumb, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-16 h-16 rounded border-2 overflow-hidden transition-all ${
                    selectedImage === idx 
                      ? "border-green-600 shadow-md" 
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <img src={thumb} alt={`${product.title} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Informações do produto */}
        <div>
          {/* Badges */}
          <div className="flex gap-2 mb-3">
            <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded">LEVE 5 PAGUE 3</span>
            <span className="bg-green-800 text-white text-xs font-bold px-3 py-1 rounded">QUALIDADE PREMIUM</span>
          </div>

          {/* Título */}
          <h1 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
            {product.title}
          </h1>

          {/* Preços */}
          <div className="mb-4">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-3xl font-bold text-gray-900">
                {formatPrice(currentPrice)}
              </span>
              <span className="text-lg text-gray-400 line-through">
                {formatPrice(product.comparePrice)}
              </span>
              <span className="bg-red-500 text-white text-sm font-bold px-2 py-0.5 rounded">
                -{product.discount}%
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              em até 12x de <strong>{formatPrice(installmentPrice)}</strong>
            </p>
            <button className="text-green-600 text-sm underline hover:no-underline mt-1">
              Formas de pagamento
            </button>
          </div>

          {/* Desconto PIX */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-5 flex items-center gap-2">
            <span className="text-green-700 text-sm font-semibold">💚 5% de desconto no pix</span>
            <span className="bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded">+ Aprovação Imediata</span>
          </div>

          {/* Seleção de tamanho */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-sm text-gray-700">TAMANHO</span>
              {selectedSize && (
                <span className="text-xs text-green-600 font-medium">Selecionado: {selectedSize}</span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[44px] h-10 px-3 rounded border-2 text-sm font-semibold transition-all ${
                    selectedSize === size
                      ? "border-green-600 bg-green-600 text-white shadow-md"
                      : "border-gray-300 text-gray-700 hover:border-green-400 hover:bg-green-50"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Personalização */}
          <div className="mb-5">
            <span className="font-semibold text-sm text-gray-700 block mb-2">PERSONALIZAR CAMISA (Nome e Número)</span>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setPersonalize(false);
                  setPersonalizationData(null);
                }}
                className={`flex-1 py-2.5 rounded border-2 text-sm font-semibold transition-all ${
                  !personalize
                    ? "border-green-600 bg-green-600 text-white"
                    : "border-gray-300 text-gray-700 hover:border-gray-400"
                }`}
              >
                Não Personalizar
              </button>
              <button
                onClick={handlePersonalizeClick}
                className={`flex-1 py-2.5 rounded border-2 text-sm font-semibold transition-all ${
                  personalize
                    ? "border-green-600 bg-green-600 text-white"
                    : "border-gray-300 text-gray-700 hover:border-gray-400"
                }`}
              >
                Personalizar (+R$30,00)
              </button>
            </div>
            {personalize && personalizationData && (
              <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800 font-semibold">
                  ✓ {personalizationData.name} #{personalizationData.number}
                </p>
                <button
                  onClick={handlePersonalizeClick}
                  className="text-xs text-green-600 hover:underline mt-1"
                >
                  Editar personalização
                </button>
              </div>
            )}
          </div>

          {/* Botão Adicionar ao Carrinho */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-lg py-4 rounded-lg transition-all shadow-lg hover:shadow-xl active:scale-[0.98] mb-5"
          >
            ADICIONAR AO CARRINHO
          </button>

          {/* Formas de pagamento */}
          <div className="border rounded-lg p-4 mb-4">
            <p className="text-xs font-bold text-gray-600 mb-3 flex items-center gap-2">
              <span>💳</span> FORMAS DE PAGAMENTO
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/VISA.svg?v=7465368297978241971763460171", alt: "Visa" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/MASTERCARD.svg?v=103501794080103759821763460170", alt: "Mastercard" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/HIPERCARD.svg?v=118215574350710381721763460170", alt: "Hipercard" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/ELO.svg?v=57363376252194448211763460170", alt: "Elo" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/AMEX.svg?v=156721050750723113511763460170", alt: "Amex" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/DISCOVER.svg?v=51104008127175826311763460170", alt: "Discover" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/PIX.svg?v=106757000572440841201763460170", alt: "Pix" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/BOLETO.svg?v=134186075353682252391763460170", alt: "Boleto" },
              ].map((card) => (
                <img key={card.alt} src={card.src} alt={card.alt} className="h-6 object-contain" />
              ))}
            </div>
          </div>

          {/* Frete e Compra Segura */}
          <div className="space-y-3 mb-4">
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <Truck size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-green-600">Frete Grátis</p>
                <p className="text-xs text-gray-600">Prazo de entrega 7-14 Dias Úteis</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <Shield size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold">Compra Segura</p>
                <p className="text-xs text-gray-600">Seus dados <strong>100% seguros.</strong> Do início ao fim de sua compra.</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 border rounded-lg p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">11489</p>
              <p className="text-xs text-gray-500 leading-tight">Pedidos entregues nos últimos 60 dias</p>
            </div>
            <div className="text-center border-x">
              <div className="flex justify-center mb-1">
                <CheckCircle size={24} className="text-green-600" />
              </div>
              <p className="text-xs text-gray-500 leading-tight">Presta bom atendimento</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-1">
                <Truck size={24} className="text-green-600" />
              </div>
              <p className="text-xs text-gray-500 leading-tight">Entrega os produtos dentro do prazo</p>
            </div>
          </div>
        </div>
      </div>

        {/* Seção de Descrição e Garantias */}
      <div className="mt-12 border-t pt-8">
        {/* Imagem de promoção - Qualidade */}
        <div className="bg-black rounded-xl overflow-hidden mb-8 p-6">
          <div className="text-center text-white">
            <p className="text-xs font-bold tracking-widest mb-2 text-green-400">MELHOR QUALIDADE</p>
            <p className="text-3xl font-black mb-4">DO MERCADO</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto">
              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-2xl mb-1">👕</p>
                <p className="text-xs font-bold">Tecido Premium</p>
                <p className="text-xs text-gray-300">100% Poliéster</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-2xl mb-1">🎨</p>
                <p className="text-xs font-bold">Estampa Fiel</p>
                <p className="text-xs text-gray-300">Alta Definição</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-2xl mb-1">✨</p>
                <p className="text-xs font-bold">Acabamento</p>
                <p className="text-xs text-gray-300">Profissional</p>
              </div>
            </div>
          </div>
        </div>

        {/* Promo Pague 2 Leve 3 */}
        <div className="border-2 border-gray-200 rounded-xl overflow-hidden mb-8 p-6 text-center">
          <p className="text-sm font-bold tracking-widest text-gray-500 mb-2">— PROMO —</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-sm mx-auto mb-4">
            <div className="bg-green-700 text-white rounded-lg p-4">
              <p className="text-sm font-bold">PAGUE 2</p>
              <p className="text-3xl sm:text-4xl font-black">LEVE 3</p>
            </div>
            <div className="bg-green-700 text-white rounded-lg p-4">
              <p className="text-sm font-bold">PAGUE 3</p>
              <p className="text-3xl sm:text-4xl font-black">LEVE 5</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 font-semibold">
            BASTA ADICIONAR AS CAMISAS NO CARRINHO QUE O DESCONTO É APLICADO AUTOMATICAMENTE
          </p>
        </div>

        {/* Garantias */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-green-800 rounded-xl overflow-hidden">
            <div className="p-6 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-green-600 rounded-full p-2">
                  <Shield size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-widest">DIA DE</p>
                  <p className="text-lg font-black">GARANTIA</p>
                </div>
              </div>
              <p className="text-sm font-bold">COMPRA 100% SEGURA</p>
              <p className="text-xs text-green-200 mt-1">Oferecemos garantia de qualidade em todos os produtos da nossa loja!</p>
            </div>
          </div>

          <div className="bg-green-800 rounded-xl overflow-hidden">
            <div className="p-6 text-white">
              <p className="text-2xl font-black mb-2">VOCÊ 100% SATISFEITO!</p>
              <p className="text-sm font-bold text-yellow-300">OU TODO O SEU DINHEIRO DE VOLTA!</p>
              <p className="text-xs text-green-200 mt-2">
                Aqui, a sua satisfação é mais do que Garantida! Caso o produto chegue com algum tipo de defeito, 
                entre em contato conosco que providenciaremos a troca ou faremos o seu reembolso.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 rounded-xl p-6 mb-8 text-center">
          <p className="text-sm font-bold text-gray-700 mb-2">
            GARANTIMOS UMA COMPRA SEGURA, PRODUTO DE QUALIDADE E PLENA SATISFAÇÃO, SE VOCÊ COMPRAR E NÃO SE AGRADAR 
            COM A QUALIDADE DE NOSSAS CAMISAS, VOCÊ PODE SOLICITAR A DEVOLUÇÃO EM ATÉ 7 DIAS, APÓS RECEBIDO
          </p>
        </div>

        {/* Entrega Rápida */}
        <div className="bg-green-800 rounded-xl p-6 mb-8 text-white">
          <p className="text-2xl font-black mb-1">ENTREGA RÁPIDA</p>
          <p className="text-sm font-bold text-green-300">SEGURA E RASTREADA!</p>
          <p className="text-xs text-green-200 mt-3">
            TE ASSESSORAMOS EM TODAS AS ETAPAS DA SUA COMPRA. GARANTIMOS UMA COMPRA SEGURA, PRODUTO DE QUALIDADE 
            E PLENA SATISFAÇÃO. ASSIM QUE A SUA COMPRA FOR CONFIRMADA, NOSSA EQUIPE ENTRARÁ EM CONTATO VIA E-MAIL 
            EM ATÉ 7 DIAS ÚTEIS PARA FORNECER O CÓDIGO DE RASTREAMENTO, QUE PODERÁ SER ACOMPANHADO EM TEMPO REAL.
          </p>
          <div className="flex items-center gap-2 mt-4 text-2xl">
            <span>📦</span>
            <span>→</span>
            <span>🚚</span>
            <span>→</span>
            <span>📍</span>
            <span>→</span>
            <span>🤝</span>
            <span>→</span>
            <span>✅</span>
          </div>
        </div>

        {/* Compra Segura - Pagamentos */}
        <div className="bg-green-900 rounded-xl p-6 mb-8 text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-green-400">✓</span>
              <span className="font-bold">COMPRA 100% SEGURA</span>
              <span className="text-green-400">✓</span>
              <span className="font-bold">AMBIENTE CRIPTOGRAFADO</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/VISA.svg?v=7465368297978241971763460171", alt: "Visa" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/MASTERCARD.svg?v=103501794080103759821763460170", alt: "Mastercard" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/ELO.svg?v=57363376252194448211763460170", alt: "Elo" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/PIX.svg?v=106757000572440841201763460170", alt: "Pix" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/BOLETO.svg?v=134186075353682252391763460170", alt: "Boleto" },
              ].map((card) => (
                <img key={card.alt} src={card.src} alt={card.alt} className="h-6 object-contain bg-white rounded px-1" />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Descrição e Avaliações */}
      <div className="mt-8 border-t pt-8">
        <div className="flex border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab("description")}
            className={`px-6 py-3 font-semibold text-sm transition-all ${
              activeTab === "description"
                ? "border-b-2 border-green-600 text-green-700"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Descrição
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`px-6 py-3 font-semibold text-sm transition-all ${
              activeTab === "reviews"
                ? "border-b-2 border-green-600 text-green-700"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Avaliações ({reviews.length})
          </button>
        </div>

        {activeTab === "description" && (
          <div className="text-center">
            <img 
              src={product.description} 
              alt="Descrição do produto" 
              className="max-w-[720px] w-full mx-auto"
            />
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="max-w-2xl">
            {/* Resumo das avaliações */}
            <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
              <div className="text-center">
                <p className="text-5xl font-black text-gray-900">4.8</p>
                <div className="flex gap-0.5 justify-center my-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={16} className={i <= 5 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                  ))}
                </div>
                <p className="text-xs text-gray-500">{reviews.length} avaliações</p>
              </div>
              <div className="flex-1">
                {[5,4,3,2,1].map(stars => (
                  <div key={stars} className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-gray-600 w-4">{stars}</span>
                    <Star size={12} className="fill-yellow-400 text-yellow-400" />
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: stars === 5 ? "80%" : stars === 4 ? "15%" : "5%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lista de avaliações */}
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border rounded-xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-sm">{review.author}</p>
                      <div className="flex gap-0.5 mt-0.5">
                        {[1,2,3,4,5].map(i => (
                          <Star key={i} size={14} className={i <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">{review.date}</p>
                      {review.verified && (
                        <span className="text-xs text-green-600 flex items-center gap-1 justify-end">
                          <CheckCircle size={12} /> Compra verificada
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal de Personalização */}
      <PersonalizationModal
        isOpen={personalizationModalOpen}
        onClose={() => setPersonalizationModalOpen(false)}
        onConfirm={handlePersonalizationConfirm}
        productPrice={product.price}
      />

      {/* Modal de Zoom */}
      {zoomOpen && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-gray-300"
            onClick={() => setZoomOpen(false)}
          >
            ✕
          </button>
          <img 
            src={product.images[selectedImage]} 
            alt={product.title}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          {product.images.length > 1 && (
            <div className="absolute bottom-4 flex gap-2">
              {product.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => { e.stopPropagation(); setSelectedImage(idx); }}
                  className={`w-2 h-2 rounded-full ${idx === selectedImage ? "bg-white" : "bg-gray-500"}`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer
        promoMessage={promoMessage}
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        items={items}
        onRemoveItem={removeItem}
        onUpdateQuantity={updateQuantity}
        subtotalPrice={subtotalPrice}
        discountAmount={discountAmount}
        totalPrice={totalPrice}
      />
    </div>
  );
}
