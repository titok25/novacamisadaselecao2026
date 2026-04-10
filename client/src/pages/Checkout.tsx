/**
 * Checkout - Página de finalização de compra
 * Inclui: Formulário de dados, Order Bump, Resumo do Pedido e Integração Pix
 */
import { useState, useMemo } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useLocation } from "wouter";
import { useCart } from "@/contexts/CartContext";
import { formatPrice, relatedProducts } from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ShieldCheck, Truck, CreditCard, Lock, ArrowRight, ShoppingBag, Plus, Check, Copy, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface PaymentData {
  transactionId?: string;
  pixCode?: string;
  calculatedAmount?: number;
  qrCode?: string;
}

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { items, subtotalPrice, discountAmount, totalPrice, promoMessage, addItem } = useCart();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cpf: "",
    cep: "",
    address: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: ""
  });

  const [loading, setLoading] = useState(false);
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);
  const [copied, setCopied] = useState(false);

  // Produtos para Order Bump
  const orderBumpProducts = useMemo(() => {
    return relatedProducts.slice(0, 2);
  }, []);

  const [addedBumps, setAddedBumps] = useState<number[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddBump = (product: any) => {
    if (addedBumps.includes(product.id)) return;
    
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.images[0],
      size: "G",
      personalize: false
    });
    
    setAddedBumps(prev => [...prev, product.id]);
    toast.success(`${product.title} adicionado ao seu pedido!`);
  };

  const handleCopyPixCode = () => {
    if (paymentData?.pixCode) {
      navigator.clipboard.writeText(paymentData.pixCode);
      setCopied(true);
      toast.success("Código PIX copiado!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (items.length === 0) {
      toast.error("Seu carrinho está vazio!");
      return;
    }

    if (!formData.name || !formData.email || !formData.cpf || !formData.address) {
      toast.error("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    setLoading(true);
    
    try {
      // CORREÇÃO 2: Enviar amount e unit_price em centavos (inteiros)
      // A API FreePay exige valores em centavos (ex: R$ 199,90 → 19990)
      const payload = {
        amount: Math.round(totalPrice),
        customer: {
          name: formData.name,
          email: formData.email,
          document: formData.cpf,
          phone: formData.phone
        },
        items: items.map(it => ({
          title: it.title,
          quantity: it.quantity,
          unit_price: Math.round(it.price)  // Preço já está em centavos no data/products.ts
        })),
        metadata: {
          address: `${formData.address}, ${formData.number} - ${formData.neighborhood}, ${formData.city}/${formData.state}`,
          cep: formData.cep
        }
      };

      console.log("Enviando para API:", payload);
      
      const response = await fetch('/api/create-pix', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      console.log("Resposta da API:", data);

      if (!response.ok) {
        // Extrair mensagem de erro detalhada
        let errorMsg = 'Erro ao processar pagamento';
        
        if (Array.isArray(data.errors) && data.errors.length > 0) {
          // Se a Freepay retornar um array de erros (comum em validações)
          errorMsg = data.errors.map((e: any) => e.message || e).join('; ');
        } else if (data.debugInfo?.message) {
          errorMsg = data.debugInfo.message;
        } else if (data.message) {
          errorMsg = data.message;
        } else if (data.error) {
          errorMsg = data.error;
        }
        
        // Adicionar detalhes se disponível
        if (data.debugInfo?.details && typeof data.debugInfo.details === 'string') {
          errorMsg += ` - ${data.debugInfo.details}`;
        }
        
        throw new Error(errorMsg);
      }

      if (data.data) {
        setPaymentData(data.data);
        toast.success("PIX gerado com sucesso!");
      } else {
        throw new Error('Resposta inválida da API');
      }
    } catch (error) {
      console.error("Erro:", error);
      const errorMsg = error instanceof Error ? error.message : "Erro ao processar o pagamento. Tente novamente.";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Tela de Pagamento PIX
  if (paymentData?.pixCode) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col">
        <Header />
        
        <main className="flex-1 flex items-center justify-center p-4 py-12">
          <div className="max-w-md w-full">
            {/* Card Principal */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-green-600">
              {/* Header */}
              <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-8 text-center">
                <CheckCircle2 size={48} className="text-white mx-auto mb-3" />
                <h1 className="text-2xl font-black text-white">Pagamento Gerado!</h1>
                <p className="text-green-100 text-sm mt-2">Escaneie o QR Code ou copie o código</p>
              </div>

              {/* Conteúdo */}
              <div className="p-6 space-y-6">
                {/* Resumo do Pedido */}
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-semibold">{formatPrice(subtotalPrice)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Desconto:</span>
                      <span className="font-semibold">-{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 flex justify-between">
                    <span className="font-bold">Total:</span>
                    <span className="text-lg font-black text-green-600">{formatPrice(totalPrice)}</span>
                  </div>
                </div>

                {/* QR Code */}
                <div className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center">
                  <p className="text-xs text-gray-500 mb-3 font-semibold">ESCANEIE COM SEU CELULAR</p>
                  <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center min-h-[200px]">
                    <div className="bg-white p-2 rounded-lg">
                      <QRCodeSVG 
                        value={paymentData.pixCode} 
                        size={200}
                        level="M"
                        includeMargin={true}
                      />
                    </div>
                  </div>
                </div>

                {/* Código Copia e Cola */}
                <div className="space-y-2">
                  <p className="text-xs text-gray-500 font-semibold">CÓDIGO PIX (COPIA E COLA)</p>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={paymentData.pixCode}
                      readOnly
                      className="flex-1 bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-xs font-mono text-gray-700 truncate"
                    />
                    <Button 
                      onClick={handleCopyPixCode}
                      className={`${copied ? 'bg-green-600' : 'bg-gray-800'} hover:${copied ? 'bg-green-700' : 'bg-gray-900'} text-white`}
                      size="sm"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                    </Button>
                  </div>
                </div>

                {/* Info de Transação */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
                  <p className="text-xs text-blue-700">
                    <span className="font-bold">ID da Transação:</span> {paymentData.transactionId}
                  </p>
                </div>

                {/* Instruções */}
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-2">
                  <p className="text-sm font-bold text-amber-900">Como pagar:</p>
                  <ol className="text-xs text-amber-800 space-y-1 list-decimal list-inside">
                    <li>Abra seu app de banco ou carteira digital</li>
                    <li>Selecione "Pagar com PIX"</li>
                    <li>Escaneie o QR Code ou cole o código</li>
                    <li>Confirme o pagamento</li>
                  </ol>
                </div>

                {/* Botões */}
                <div className="space-y-2">
                  <Button 
                    onClick={() => setLocation("/")}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3"
                  >
                    Voltar para Loja
                  </Button>
                  <p className="text-xs text-gray-500 text-center">
                    Você receberá um e-mail de confirmação quando o pagamento for recebido.
                  </p>
                </div>
              </div>
            </div>

            {/* Segurança */}
            <div className="text-center mt-6 space-y-2">
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <Lock size={12} />
                <span>Ambiente 100% Seguro e Criptografado</span>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-6">
          <h1 className="text-2xl font-black text-gray-900">Finalizar Compra</h1>
          <p className="text-gray-500 text-sm mt-1">Preencha seus dados para gerar o PIX</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Formulário */}
            <div className="lg:col-span-2 space-y-6">
              {/* Dados Pessoais */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <ShoppingBag size={20} className="text-green-600" />
                  Dados Pessoais
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Label htmlFor="name">Nome Completo *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="João Silva"
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">E-mail *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="joao@email.com"
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="(11) 99999-9999"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cpf">CPF *</Label>
                    <Input
                      id="cpf"
                      name="cpf"
                      value={formData.cpf}
                      onChange={handleInputChange}
                      placeholder="000.000.000-00"
                      required
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Endereço */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Truck size={20} className="text-green-600" />
                  Endereço de Entrega
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cep">CEP</Label>
                    <Input
                      id="cep"
                      name="cep"
                      value={formData.cep}
                      onChange={handleInputChange}
                      placeholder="00000-000"
                      className="mt-1"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address">Endereço *</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Rua, Avenida..."
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="number">Número</Label>
                    <Input
                      id="number"
                      name="number"
                      value={formData.number}
                      onChange={handleInputChange}
                      placeholder="123"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="complement">Complemento</Label>
                    <Input
                      id="complement"
                      name="complement"
                      value={formData.complement}
                      onChange={handleInputChange}
                      placeholder="Apto, Bloco..."
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="neighborhood">Bairro</Label>
                    <Input
                      id="neighborhood"
                      name="neighborhood"
                      value={formData.neighborhood}
                      onChange={handleInputChange}
                      placeholder="Bairro"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">Cidade</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="São Paulo"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">Estado</Label>
                    <Input
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="SP"
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Order Bumps */}
              {orderBumpProducts.length > 0 && (
                <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-6">
                  <h2 className="text-lg font-bold text-amber-900 mb-1 flex items-center gap-2">
                    <Plus size={20} />
                    Adicione ao seu pedido
                  </h2>
                  <p className="text-sm text-amber-700 mb-4">Aproveite e leve mais por menos!</p>
                  <div className="space-y-3">
                    {orderBumpProducts.map((product: any) => (
                      <div key={product.id} className="bg-white rounded-lg p-4 flex items-center gap-4 border border-amber-200">
                        <img src={product.images[0]} alt={product.title} className="w-16 h-16 object-cover rounded-lg" />
                        <div className="flex-1">
                          <p className="font-bold text-sm text-gray-900">{product.title}</p>
                          <p className="text-green-600 font-black">{formatPrice(product.price)}</p>
                        </div>
                        <Button
                          type="button"
                          onClick={() => handleAddBump(product)}
                          disabled={addedBumps.includes(product.id)}
                          size="sm"
                          className={addedBumps.includes(product.id) ? 'bg-green-600 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'}
                        >
                          {addedBumps.includes(product.id) ? <Check size={16} /> : <Plus size={16} />}
                          {addedBumps.includes(product.id) ? 'Adicionado' : 'Adicionar'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Resumo do Pedido */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-4">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Resumo do Pedido</h2>
                
                {/* Itens */}
                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex items-center gap-3">
                      <img src={item.image} alt={item.title} className="w-12 h-12 object-cover rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-900 truncate">{item.title}</p>
                        <p className="text-xs text-gray-500">Tam: {item.size} | Qtd: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>

                {/* Totais */}
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-semibold">{formatPrice(subtotalPrice)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Desconto:</span>
                      <span className="font-semibold">-{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  {promoMessage && (
                    <p className="text-xs text-green-600 font-semibold">{promoMessage}</p>
                  )}
                  <div className="border-t pt-2 flex justify-between">
                    <span className="font-bold text-gray-900">Total:</span>
                    <span className="text-xl font-black text-green-600">{formatPrice(totalPrice)}</span>
                  </div>
                </div>

                {/* Pagamento PIX */}
                <div className="mt-4 bg-green-50 rounded-lg p-3 flex items-center gap-2">
                  <CreditCard size={16} className="text-green-600" />
                  <div>
                    <p className="text-xs font-bold text-green-800">Pagamento via PIX</p>
                    <p className="text-xs text-green-600">Aprovação instantânea</p>
                  </div>
                </div>

                {/* Botão de Finalizar */}
                <Button
                  type="submit"
                  disabled={loading || items.length === 0}
                  className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-black py-4 text-base"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Gerando PIX...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Lock size={16} />
                      Gerar PIX — {formatPrice(totalPrice)}
                      <ArrowRight size={16} />
                    </span>
                  )}
                </Button>

                {/* Selos de Segurança */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <ShieldCheck size={14} className="text-green-600" />
                    <span>Compra 100% segura e protegida</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Lock size={14} className="text-green-600" />
                    <span>Dados criptografados com SSL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
