/**
 * CartDrawer - Drawer/Popup do carrinho que aparece ao adicionar item
 * Supreme Sports Replica
 */
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { X, Trash2, Plus, Minus, Tag } from "lucide-react";
import { CartItem } from "@/contexts/CartContext";
import { formatPrice } from "@/data/products";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: number, size: string) => void;
  onUpdateQuantity: (id: number, size: string, quantity: number) => void;
  subtotalPrice?: number;
  discountAmount?: number;
  totalPrice?: number;
  promoMessage?: string;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onUpdateQuantity,
  subtotalPrice = 0,
  discountAmount = 0,
  totalPrice = 0,
  promoMessage = "",
}: CartDrawerProps) {
  const [autoClose, setAutoClose] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        onClose();
        setAutoClose(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [autoClose, onClose]);

  const calculatedTotalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const getItemKey = (item: CartItem) => `${item.id}-${item.size}`;

  // Dica de promoção para incentivar o cliente
  const getPromoHint = () => {
    if (calculatedTotalItems === 0) return null;
    if (calculatedTotalItems >= 5) return null; // já tem a melhor promoção
    if (calculatedTotalItems >= 3) {
      // Já tem 3x2, falta para 5x3
      const faltam = 5 - calculatedTotalItems;
      return `Adicione mais ${faltam} camisa${faltam > 1 ? "s" : ""} e leve 5 pagando só 3!`;
    }
    // Menos de 3 itens
    const faltam = 3 - calculatedTotalItems;
    return `Adicione mais ${faltam} camisa${faltam > 1 ? "s" : ""} e leve 3 pagando só 2!`;
  };

  const promoHint = getPromoHint();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transition-transform duration-300 flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Seu Carrinho</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Dica de promoção */}
        {promoHint && items.length > 0 && (
          <div className="mx-4 mt-3 bg-amber-50 border border-amber-300 rounded-lg px-4 py-2 flex items-center gap-2">
            <Tag size={16} className="text-amber-600 flex-shrink-0" />
            <p className="text-xs font-semibold text-amber-700">{promoHint}</p>
          </div>
        )}

        {/* Promoção ativa */}
        {promoMessage && (
          <div className="mx-4 mt-2 bg-green-50 border border-green-300 rounded-lg px-4 py-2">
            <p className="text-xs font-bold text-green-700">{promoMessage}</p>
          </div>
        )}

        {/* Conteúdo */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-gray-500 font-semibold mb-2">Seu carrinho está vazio</p>
              <p className="text-sm text-gray-400">Adicione produtos para começar suas compras</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={getItemKey(item)}
                  className="flex gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  {/* Imagem */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  {/* Detalhes */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-900 line-clamp-2">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Tamanho: {item.size}</p>
                    {item.personalize && item.personalizationName && (
                      <p className="text-xs text-green-600 font-semibold mt-1">
                        ✓ {item.personalizationName} #{item.personalizationNumber}
                      </p>
                    )}
                    <p className="font-bold text-green-600 mt-2">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  {/* Controles */}
                  <div className="flex flex-col items-end gap-2">
                    {/* Quantidade */}
                    <div className="flex items-center gap-1 bg-white border border-gray-300 rounded">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, item.size, Math.max(1, item.quantity - 1))
                        }
                        className="p-1 hover:bg-gray-100 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, item.size, item.quantity + 1)
                        }
                        className="p-1 hover:bg-gray-100 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Remover */}
                    <button
                      onClick={() => onRemoveItem(item.id, item.size)}
                      className="text-red-600 hover:text-red-700 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 p-6 space-y-4">
            {/* Resumo */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal ({calculatedTotalItems} item{calculatedTotalItems !== 1 ? "s" : ""}):</span>
                <span>{formatPrice(subtotalPrice)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-sm text-green-600 font-semibold">
                  <span>Desconto promocional:</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm text-gray-600">
                <span>Frete:</span>
                <span className="text-green-600 font-semibold">Grátis</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span className="text-green-600">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            {/* Botões */}
            <div className="space-y-2">
              <button
                onClick={() => {
                  setLocation("/checkout");
                  onClose();
                }}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 rounded-lg transition-colors"
              >
                Finalizar Compra
              </button>
              <button
                onClick={onClose}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors"
              >
                Continuar Comprando
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
