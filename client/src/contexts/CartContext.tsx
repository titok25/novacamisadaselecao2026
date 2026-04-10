/**
 * CartContext - Gerenciamento do carrinho de compras
 * Supreme Sports Replica
 *
 * Promoção automática:
 * - 3 camisas: paga o preço de 2 (desconto de 1 camisa — preço médio)
 * - 5 camisas: paga o preço de 3 (desconto de 2 camisas — preço médio)
 *
 * Regras:
 *  • Cada grupo de 3 itens → desconta 1 item (preço médio)
 *  • Cada grupo de 5 itens → desconta 2 itens (preço médio)
 *  • Promoções NÃO se acumulam: aplica-se apenas a maior promoção ativa.
 *    Ex.: 6 itens → aplica 5+1 (leve 5 pague 3 para o grupo de 5, mais 1 sem desconto)
 *         ou 3+3 (dois grupos de "leve 3 pague 2").
 *    Implementação simplificada: aplica o maior bloco de desconto possível.
 */
import { createContext, useContext, useState, useMemo, useEffect, ReactNode } from "react";

export interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  size: string;
  personalize: boolean;
  personalizationName?: string;
  personalizationNumber?: string;
  quantity: number;
}

export type PromoType = "none" | "3x2" | "5x3";

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  subtotalPrice: number;
  discountAmount: number;
  totalPrice: number;
  promoType: PromoType;
  promoMessage: string;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: number, size: string) => void;
  updateQuantity: (id: number, size: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

/**
 * Calcula o desconto com base no total de itens e no preço médio.
 *
 * Estratégia: aplica o máximo de grupos "5 por 3" primeiro,
 * depois o máximo de grupos "3 por 2" com os itens restantes.
 *
 * Exemplo:
 *   6 itens → 1 grupo de 5 (desconta 2) + 1 restante (sem desconto) = desconta 2 itens
 *   6 itens → 2 grupos de 3 (desconta 1 cada) = desconta 2 itens  ← mesmo resultado
 *   8 itens → 1 grupo de 5 (desconta 2) + 1 grupo de 3 (desconta 1) = desconta 3 itens
 */
function calcDiscount(totalItems: number, avgPrice: number): {
  discountItems: number;
  promoType: PromoType;
} {
  if (totalItems < 3) return { discountItems: 0, promoType: "none" };

  let remaining = totalItems;
  let discountItems = 0;
  let usedPromo5 = false;
  let usedPromo3 = false;

  // Grupos de 5
  const groups5 = Math.floor(remaining / 5);
  if (groups5 > 0) {
    discountItems += groups5 * 2;
    remaining -= groups5 * 5;
    usedPromo5 = true;
  }

  // Grupos de 3 com os restantes
  const groups3 = Math.floor(remaining / 3);
  if (groups3 > 0) {
    discountItems += groups3 * 1;
    usedPromo3 = true;
  }

  const promoType: PromoType =
    usedPromo5 && usedPromo3
      ? "5x3"
      : usedPromo5
      ? "5x3"
      : usedPromo3
      ? "3x2"
      : "none";

  return { discountItems, promoType };
}

// Chave para localStorage
const CART_STORAGE_KEY = 'supreme_sports_cart';

// Função para carregar carrinho do localStorage
function loadCartFromStorage(): CartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Validar que é um array válido
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.warn('Erro ao carregar carrinho do localStorage:', error);
  }
  return [];
}

// Função para salvar carrinho no localStorage
function saveCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.warn('Erro ao salvar carrinho no localStorage:', error);
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadCartFromStorage());
  
  // Sincronizar com localStorage sempre que items mudar
  useEffect(() => {
    saveCartToStorage(items);
  }, [items]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const { discountAmount, totalPrice, promoType, promoMessage } =
    useMemo(() => {
      if (totalItems === 0) {
        return {
          discountAmount: 0,
          totalPrice: 0,
          promoType: "none" as PromoType,
          promoMessage: "",
        };
      }

      const avgPrice = subtotalPrice / totalItems;
      const { discountItems, promoType } = calcDiscount(totalItems, avgPrice);
      const discountAmount = discountItems * avgPrice;
      const totalPrice = subtotalPrice - discountAmount;

      let promoMessage = "";
      if (promoType === "5x3") {
        promoMessage = "🎉 Promoção aplicada: LEVE 5 PAGUE 3";
      } else if (promoType === "3x2") {
        promoMessage = "🎉 Promoção aplicada: LEVE 3 PAGUE 2";
      }

      return { discountAmount, totalPrice, promoType, promoMessage };
    }, [totalItems, subtotalPrice]);

  const addItem = (newItem: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.id === newItem.id &&
          item.size === newItem.size &&
          item.personalize === newItem.personalize &&
          item.personalizationName === newItem.personalizationName &&
          item.personalizationNumber === newItem.personalizationNumber
      );
      let updated: CartItem[];
      if (existing) {
        updated = prev.map((item) =>
          item.id === newItem.id &&
          item.size === newItem.size &&
          item.personalize === newItem.personalize &&
          item.personalizationName === newItem.personalizationName &&
          item.personalizationNumber === newItem.personalizationNumber
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updated = [...prev, { ...newItem, quantity: 1 }];
      }
      // Salvar no localStorage após adicionar
      saveCartToStorage(updated);
      return updated;
    });
  };

  const removeItem = (id: number, size: string) => {
    setItems((prev) => {
      const filtered = prev.filter((item) => !(item.id === id && item.size === size));
      // Salvar no localStorage após remover
      saveCartToStorage(filtered);
      return filtered;
    });
  };

  const updateQuantity = (id: number, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id, size);
      return;
    }
    setItems((prev) => {
      const updated = prev.map((item) =>
        item.id === id && item.size === size ? { ...item, quantity } : item
      );
      // Salvar no localStorage após atualizar
      saveCartToStorage(updated);
      return updated;
    });
  };

  const clearCart = () => {
    setItems([]);
    // Também limpar do localStorage
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch (error) {
      console.warn('Erro ao limpar carrinho do localStorage:', error);
    }
  };

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotalPrice,
        discountAmount,
        totalPrice,
        promoType,
        promoMessage,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
