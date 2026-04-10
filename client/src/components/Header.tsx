/**
 * Header - Supreme Sports Replica
 * Design: Fiel ao original - fundo preto, logo centralizado, menu de navegação verde escuro
 * Inclui: barra de anúncio animada, menu com dropdowns, carrinho e login
 */
import { useState } from "react";
import { Link } from "wouter";
import { Search, User, ShoppingCart, ChevronDown, X, Menu } from "lucide-react";
import { useLocation } from "wouter";
import { useCart } from "@/contexts/CartContext";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663530751349/fzLwvCd2GR65zPzCczXp4N/logo_2e1c4791.png";

const navItems = [
  { label: "INÍCIO", href: "/" },
  { 
    label: "BRASILEIRÃO", 
    href: "#",
    dropdown: ["Corinthians", "Palmeiras", "Flamengo", "São Paulo", "Santos", "Grêmio", "Internacional", "Atlético Mineiro", "Cruzeiro", "Fluminense", "Vasco", "Botafogo"]
  },
  { 
    label: "INTERNACIONAIS", 
    href: "#",
    dropdown: ["Real Madrid", "Barcelona", "PSG", "Bayern de Munique", "Manchester United", "Arsenal", "Chelsea", "Liverpool", "Juventus", "Inter Miami"]
  },
  { 
    label: "SELEÇÕES", 
    href: "#",
    dropdown: ["Brasil", "Argentina", "França", "Alemanha", "Portugal", "Espanha", "Inglaterra", "Itália"]
  },
  { label: "CHUTEIRAS", href: "#" },
  { label: "FEMININAS", href: "#" },
  { label: "KIT INFANTIL", href: "#" },
  { label: "RETRÔ", href: "#" },
  { label: "VERSÃO JOGADOR", href: "#" },
  { label: "COLEÇÃO INVERNO", href: "#" },
  { label: "ACESSÓRIOS", href: "#" },
  { label: "RASTREAR PEDIDO", href: "#" },
];

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [, setLocation] = useLocation();
  const { items, totalItems, removeItem, totalPrice, subtotalPrice, discountAmount, promoMessage } = useCart();

  return (
    <>
      {/* Barra de anúncio animada */}
      <div className="bg-black overflow-hidden h-[40px] flex items-center">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-2 px-1">
              <img 
                src="https://supremesports.com.br/cdn/shop/files/barra-de-anuncio-supreme-sports.png?v=1772382539" 
                alt="Promoção Pague 2 Leve 3" 
                className="h-8 sm:h-10 object-contain"
              />
              <img 
                src="https://supremesports.com.br/cdn/shop/files/barra-de-anuncio-supreme-sports_40007947-9213-4ac2-8dde-15227465be20.png?v=1772382541" 
                alt="Promoção Pague 3 Leve 5" 
                className="h-8 sm:h-10 object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Header principal */}
      <header className="bg-black sticky top-0 z-50 shadow-lg">
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="flex items-center justify-between h-[70px]">
            {/* Busca */}
            <div className="flex items-center gap-2 flex-1">
              {searchOpen ? (
                <div className="flex items-center bg-white rounded px-3 py-1 w-64">
                  <Search size={16} className="text-gray-500 mr-2" />
                  <input 
                    type="text" 
                    placeholder="O que você está buscando?" 
                    className="text-sm outline-none flex-1 text-gray-800"
                    autoFocus
                  />
                  <button onClick={() => setSearchOpen(false)}>
                    <X size={16} className="text-gray-500" />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setSearchOpen(true)}
                  className="text-white hover:text-green-400 transition-colors"
                >
                  <Search size={20} />
                </button>
              )}
            </div>

            {/* Logo */}
            <Link href="/" className="flex items-center justify-center">
              <img src={LOGO_URL} alt="Supreme Sports" className="h-12 object-contain" />
            </Link>

            {/* Ações direita */}
            <div className="flex items-center gap-4 flex-1 justify-end">
              <a href="#" className="text-white text-sm hover:text-green-400 transition-colors hidden md:flex items-center gap-1">
                <User size={18} />
                <span>Login ›</span>
              </a>
              
              {/* Carrinho */}
              <button 
                onClick={() => setCartOpen(true)}
                className="text-white hover:text-green-400 transition-colors relative"
              >
                <ShoppingCart size={22} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Menu mobile */}
              <button 
                className="md:hidden text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Barra de navegação */}
        <nav className="bg-[#1a1a1a] border-t border-gray-800 hidden md:block overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-4">
            <ul className="flex items-center gap-0 overflow-x-hidden flex-wrap">
              {navItems.map((item) => (
                <li 
                  key={item.label} 
                  className="relative group"
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link 
                    href={item.href}
                    className="flex items-center gap-1 text-white text-xs font-semibold tracking-wide px-3 py-3 hover:text-green-400 hover:bg-[#2a2a2a] transition-all whitespace-nowrap"
                  >
                    {item.label}
                    {item.dropdown && <ChevronDown size={12} />}
                  </Link>
                  
                  {/* Dropdown */}
                  {item.dropdown && activeDropdown === item.label && (
                    <div className="absolute top-full left-0 bg-white shadow-xl rounded-b z-50 min-w-[180px] py-2">
                      {item.dropdown.map((subItem) => (
                        <a 
                          key={subItem}
                          href="#"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors"
                        >
                          {subItem}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Menu mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1a1a1a] border-t border-gray-800">
            <div className="px-4 py-2">
              <div className="flex items-center bg-white rounded px-3 py-2 mb-3">
                <Search size={16} className="text-gray-500 mr-2" />
                <input 
                  type="text" 
                  placeholder="O que você está buscando?" 
                  className="text-sm outline-none flex-1 text-gray-800"
                />
              </div>
              {navItems.map((item) => (
                <a 
                  key={item.label}
                  href={item.href}
                  className="block text-white text-sm py-2 border-b border-gray-700 hover:text-green-400"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Carrinho Lateral */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div 
            className="flex-1 bg-black/50"
            onClick={() => setCartOpen(false)}
          />
          <div className="w-[380px] bg-white h-full flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-bold text-lg">Seu Carrinho</h2>
              <button onClick={() => setCartOpen(false)}>
                <X size={24} />
              </button>
            </div>
            
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <ShoppingCart size={48} className="text-gray-300 mb-4" />
                <p className="text-gray-500">Seu carrinho está vazio</p>
                <button 
                  onClick={() => setCartOpen(false)}
                  className="mt-4 bg-green-600 text-white px-6 py-2 rounded font-semibold hover:bg-green-700 transition-colors"
                >
                  Continuar comprando
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.size}-${item.personalize}`} className="flex gap-3 border-b pb-4">
                      <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded" />
                      <div className="flex-1">
                        <p className="text-sm font-medium leading-tight">{item.title}</p>
                        <p className="text-xs text-gray-500 mt-1">Tamanho: {item.size}</p>
                        {item.personalize && <p className="text-xs text-gray-500">Com personalização</p>}
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-bold text-green-700">
                            {(item.price / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                          </span>
                          <button 
                            onClick={() => removeItem(item.id, item.size)}
                            className="text-red-500 text-xs hover:underline"
                          >
                            Remover
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="p-4 border-t">
                  {promoMessage && (
                    <div className="mb-3 bg-green-50 border border-green-300 rounded px-3 py-2">
                      <p className="text-xs font-bold text-green-700">{promoMessage}</p>
                    </div>
                  )}
                  <div className="space-y-1 mb-3">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Subtotal:</span>
                      <span>{(subtotalPrice / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-sm text-green-600 font-semibold">
                        <span>Desconto:</span>
                        <span>-{(discountAmount / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-base border-t pt-1">
                      <span>Total:</span>
                      <span className="text-green-700">
                        {(totalPrice / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                    </div>
                  </div>
                  <textarea 
                    placeholder="Adicionar observações"
                    className="w-full border rounded p-2 text-sm mb-3 resize-none h-16"
                  />
                  <button 
                    onClick={() => {
                      setLocation("/checkout");
                      setCartOpen(false);
                    }}
                    className="w-full bg-green-600 text-white py-3 rounded font-bold hover:bg-green-700 transition-colors"
                  >
                    FINALIZAR COMPRA
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
