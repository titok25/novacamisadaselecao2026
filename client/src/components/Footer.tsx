/**
 * Footer - Supreme Sports Replica
 * Design: Fundo preto, colunas com informações institucionais, formas de pagamento e selos de segurança
 */
export default function Footer() {
  return (
    <footer className="bg-black text-white mt-16">
      <div className="max-w-[1280px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Central de Atendimento */}
          <div>
            <h3 className="font-bold text-sm tracking-wider mb-4 text-gray-300 uppercase">Central de Atendimento</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p className="flex items-center gap-2">
                <span>🕐</span>
                <span>Atendimento: Seg. à sex. – 09h às 17h</span>
              </p>
              <p className="flex items-center gap-2">
                <span>📱</span>
                <span>Contato: (11) 92059-0608</span>
              </p>
              <p className="flex items-center gap-2">
                <span>✉️</span>
                <span>Email: atendimento@supremesports.com.br</span>
              </p>
            </div>
          </div>

          {/* Institucional */}
          <div>
            <h3 className="font-bold text-sm tracking-wider mb-4 text-gray-300 uppercase">Institucional</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                "Sobre Nós",
                "Termos de Uso",
                "Políticas de Privacidade",
                "Política de Frete e Tributação Alfandegária",
                "Políticas de Cancelamento e Reembolso",
                "Política de Origem do Produto",
                "Política de Envio",
                "Trocas e Devoluções",
                "Avisos Legais",
                "Rastrear Pedido",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-green-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Formas de Pagamento e Selos */}
          <div>
            <h3 className="font-bold text-sm tracking-wider mb-4 text-gray-300 uppercase">Formas de Pagamento</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/VISA.svg?v=7465368297978241971763460171", alt: "Visa" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/DINNERS.svg?v=43760574535310140211763460170", alt: "Dinners" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/MASTERCARD.svg?v=103501794080103759821763460170", alt: "Mastercard" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/HIPERCARD.svg?v=118215574350710381721763460170", alt: "Hipercard" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/AURA.svg?v=74321338444638128441763460170", alt: "Aura" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/ELO.svg?v=57363376252194448211763460170", alt: "Elo" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/AMEX.svg?v=156721050750723113511763460170", alt: "Amex" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/DISCOVER.svg?v=51104008127175826311763460170", alt: "Discover" },
                { src: "https://supremesports.com.br/cdn/shop/t/2/assets/PIX.svg?v=106757000572440841201763460170", alt: "Pix" },
              ].map((card) => (
                <img key={card.alt} src={card.src} alt={card.alt} className="h-6 object-contain bg-white rounded px-1" />
              ))}
            </div>

            <h3 className="font-bold text-sm tracking-wider mb-4 text-gray-300 uppercase">Loja Verificada</h3>
            <div className="flex gap-3">
              <a href="https://transparencyreport.google.com/safe-browsing/search" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://supremesports.com.br/cdn/shop/t/2/assets/google-site-seguro-pt.svg?v=155074155766319559741763460170" 
                  alt="Google Site Seguro" 
                  className="h-10 object-contain"
                />
              </a>
              <img 
                src="https://supremesports.com.br/cdn/shop/t/2/assets/SSL.svg?v=141831784581712243861763460171" 
                alt="SSL Seguro" 
                className="h-10 object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 py-4">
        <div className="max-w-[1280px] mx-auto px-4 text-center text-sm text-gray-500">
          <p>© Supreme Sports | Todos os direitos reservados.</p>
          <p className="mt-1">Site feito por <a href="#" className="text-green-400 hover:underline">Agência Ecom</a></p>
        </div>
      </div>
    </footer>
  );
}
