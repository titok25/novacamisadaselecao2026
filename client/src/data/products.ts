// Dados dos produtos da Supreme Sports
// Imagens hospedadas diretamente no CDN do Shopify (URLs públicas)

export interface ProductVariant {
  id: number;
  size: string;
  personalize: boolean;
  price: number;
  comparePrice: number;
  available: boolean;
}

export interface Product {
  id: number;
  title: string;
  handle: string;
  price: number;
  priceMin: number;
  priceMax: number;
  comparePrice: number;
  discount: number;
  images: string[];
  thumbnails: string[];
  description: string;
  sizes: string[];
  badge?: string;
  isJogador?: boolean;
  isFeminina?: boolean;
}

// Produto principal - Camisa Seleção Brasileira 2026/27 II (Concept)
export const mainProduct: Product = {
  id: 8751313977526,
  title: "Camisa Seleção Brasileira 2026/27 II (Concept)",
  handle: "camisa-selecao-brasileira-2026-27-ii-concept",
  price: 10990,
  priceMin: 10990,
  priceMax: 10990,
  comparePrice: 18990,
  discount: 42,
  images: [
    "https://supremesports.com.br/cdn/shop/files/Gemini_Generated_Image_tizjlwtizjlwtizj_1_-Photoroom_640x_crop_center_9d27f185-ff06-4f11-b743-9e82684ba44d_640x.webp?v=1772394050",
    "https://supremesports.com.br/cdn/shop/files/Gemini_Generated_Image_ngbxeingbxeingbx-Photoroom_640x_crop_center_f94da416-7871-4f3a-b322-dc141510a226_640x.webp?v=1772394049",
  ],
  thumbnails: [
    "https://supremesports.com.br/cdn/shop/files/Gemini_Generated_Image_tizjlwtizjlwtizj_1_-Photoroom_640x_crop_center_9d27f185-ff06-4f11-b743-9e82684ba44d_288x.webp?v=1772394050",
    "https://supremesports.com.br/cdn/shop/files/Gemini_Generated_Image_ngbxeingbxeingbx-Photoroom_640x_crop_center_f94da416-7871-4f3a-b322-dc141510a226_288x.webp?v=1772394049",
  ],
  description: "https://cdn.shopify.com/s/files/1/0709/9891/7302/files/SUPREME-SPORTS-descricao_2.png?v=1772461401",
  sizes: ["PP", "P", "M", "G", "GG", "2GG", "3GG", "4GG", "5GG"],
  badge: "OFERTAS RELÂMPAGO",
};

// Produtos do carrossel de recomendados
export const relatedProducts: Product[] = [
  {
    id: 8751312044214,
    title: "Camisa Seleção Brasileira 2026/27 I (Concept)",
    handle: "camisa-selecao-brasileira-2026-27-concept",
    price: 10990,
    priceMin: 10990,
    priceMax: 10990,
    comparePrice: 18990,
    discount: 42,
    images: [
      "https://supremesports.com.br/cdn/shop/files/Ayoze_Perez_5_600x.webp?v=1772394037",
      "https://supremesports.com.br/cdn/shop/files/Ayoze_Perez_4_493x.webp?v=1772394037",
      "https://supremesports.com.br/cdn/shop/files/float-box-generated_50_600x.webp?v=1772394037",
    ],
    thumbnails: [
      "https://supremesports.com.br/cdn/shop/files/Ayoze_Perez_5_288x.webp?v=1772394037",
      "https://supremesports.com.br/cdn/shop/files/Ayoze_Perez_4_288x.webp?v=1772394037",
      "https://supremesports.com.br/cdn/shop/files/float-box-generated_50_288x.webp?v=1772394037",
    ],
    description: "https://cdn.shopify.com/s/files/1/0709/9891/7302/files/SUPREME-SPORTS-descricao_2.png?v=1772461401",
    sizes: ["PP", "P", "M", "G", "GG", "2GG", "3GG", "4GG", "5GG"],
  },
  {
    id: 8751314239670,
    title: "Camisa Seleção Brasileira 2026/27 II Versão Jogador (Concept)",
    handle: "camisa-selecao-brasileira-2026-27-ii-versao-jogador-concept",
    price: 10990,
    priceMin: 10990,
    priceMax: 10990,
    comparePrice: 18990,
    discount: 42,
    images: [
      "https://supremesports.com.br/cdn/shop/files/camisa-brasil-ii-2026-27-azul-versao-jogador-com-detalhes-geometricos-e-acabamento-premium-2-106145f090b40b1d4e17650619014234-480-0_640x_crop_center_22d82cb0-0c3f-45be-b309-00b6d42ac0.webp?v=1772394054",
    ],
    thumbnails: [
      "https://supremesports.com.br/cdn/shop/files/camisa-brasil-ii-2026-27-azul-versao-jogador-com-detalhes-geometricos-e-acabamento-premium-2-106145f090b40b1d4e17650619014234-480-0_640x_crop_center_22d82cb0-0c3f-45be-b309-00b6d42ac0.webp?v=1772394054",
    ],
    description: "https://cdn.shopify.com/s/files/1/0709/9891/7302/files/SUPREME-SPORTS-descricao_2.png?v=1772461401",
    sizes: ["P", "M", "G", "GG", "2GG", "3GG"],
    isJogador: true,
  },
  {
    id: 8751314272438,
    title: "Camisa Seleção Brasileira 2026/27 I Versão Jogador (Concept)",
    handle: "camisa-selecao-brasileira-2026-27-i-versao-jogador-concept",
    price: 10990,
    priceMin: 10990,
    priceMax: 10990,
    comparePrice: 18990,
    discount: 42,
    images: [
      "https://supremesports.com.br/cdn/shop/files/imagem_2026-01-12_175250122_640x_crop_center_4ce24ff7-4598-4863-90f4-3692ae9340bf.webp?v=1772394053",
    ],
    thumbnails: [
      "https://supremesports.com.br/cdn/shop/files/imagem_2026-01-12_175250122_640x_crop_center_4ce24ff7-4598-4863-90f4-3692ae9340bf.webp?v=1772394053",
    ],
    description: "https://cdn.shopify.com/s/files/1/0709/9891/7302/files/SUPREME-SPORTS-descricao_2.png?v=1772461401",
    sizes: ["P", "M", "G", "GG", "2GG", "3GG"],
    isJogador: true,
  },
  {
    id: 8751314305206,
    title: "Camisa Feminina Seleção Brasileira 2026/27 I (Concept)",
    handle: "camisa-feminina-selecao-brasileira-2026-27-i-concept",
    price: 10990,
    priceMin: 10990,
    priceMax: 10990,
    comparePrice: 18990,
    discount: 42,
    images: [
      "https://supremesports.com.br/cdn/shop/files/10976500A5.jpg?v=1774878831",
    ],
    thumbnails: [
      "https://supremesports.com.br/cdn/shop/files/10976500A5.jpg?v=1774878831",
    ],
    description: "https://cdn.shopify.com/s/files/1/0709/9891/7302/files/SUPREME-SPORTS-descricao_2.png?v=1772461401",
    sizes: ["PP", "P", "M", "G", "GG", "2GG"],
    isFeminina: true,
  },
  {
    id: 8751314337974,
    title: "Camisa Feminina Jogador Seleção Brasileira 2026/27 Jordan II",
    handle: "camisa-feminina-jogador-selecao-brasileira-2026-27-jordan-ii",
    price: 10990,
    priceMin: 10990,
    priceMax: 10990,
    comparePrice: 18990,
    discount: 42,
    images: [
      "https://supremesports.com.br/cdn/shop/files/09762115A3.jpg?v=1774874968",
    ],
    thumbnails: [
      "https://supremesports.com.br/cdn/shop/files/09762115A3.jpg?v=1774874968",
    ],
    description: "https://cdn.shopify.com/s/files/1/0709/9891/7302/files/SUPREME-SPORTS-descricao_2.png?v=1772461401",
    sizes: ["PP", "P", "M", "G", "GG"],
    isFeminina: true,
    isJogador: true,
  },
  {
    id: 8751314370742,
    title: "Camisa Feminina Seleção Brasileira 2026/27 II",
    handle: "camisa-feminina-selecao-brasileira-2026-27-ii",
    price: 10990,
    priceMin: 10990,
    priceMax: 10990,
    comparePrice: 18990,
    discount: 42,
    images: [
      "https://supremesports.com.br/cdn/shop/files/09762015A3.jpg?v=1774874518",
    ],
    thumbnails: [
      "https://supremesports.com.br/cdn/shop/files/09762015A3.jpg?v=1774874518",
    ],
    description: "https://cdn.shopify.com/s/files/1/0709/9891/7302/files/SUPREME-SPORTS-descricao_2.png?v=1772461401",
    sizes: ["PP", "P", "M", "G", "GG"],
    isFeminina: true,
  },
  {
    id: 8751314403510,
    title: "Camisa Feminina Seleção Brasileira 2026/27 I",
    handle: "camisa-feminina-selecao-brasileira-2026-27-i",
    price: 10990,
    priceMin: 10990,
    priceMax: 10990,
    comparePrice: 18990,
    discount: 42,
    images: [
      "https://supremesports.com.br/cdn/shop/files/Designsemnome-2026-02-25T230707.394.png?v=1772725352",
    ],
    thumbnails: [
      "https://supremesports.com.br/cdn/shop/files/Designsemnome-2026-02-25T230707.394.png?v=1772725352",
    ],
    description: "https://cdn.shopify.com/s/files/1/0709/9891/7302/files/SUPREME-SPORTS-descricao_2.png?v=1772461401",
    sizes: ["PP", "P", "M", "G", "GG"],
    isFeminina: true,
  },
  {
    id: 8751314436278,
    title: "Camisa Seleção Brasileira Torcedor 25/26 II",
    handle: "camisa-selecao-brasileira-torcedor-25-26-ii",
    price: 10990,
    priceMin: 10990,
    priceMax: 10990,
    comparePrice: 18990,
    discount: 42,
    images: [
      "https://supremesports.com.br/cdn/shop/files/image-Photoroom_9_3394ec90-a26b-4662-85f3-e412cd85fb49.png?v=1772725527",
    ],
    thumbnails: [
      "https://supremesports.com.br/cdn/shop/files/image-Photoroom_9_3394ec90-a26b-4662-85f3-e412cd85fb49.png?v=1772725527",
    ],
    description: "https://cdn.shopify.com/s/files/1/0709/9891/7302/files/SUPREME-SPORTS-descricao_2.png?v=1772461401",
    sizes: ["PP", "P", "M", "G", "GG", "2GG"],
  },
];

// Avaliações dos produtos
export const reviews = [
  {
    id: 1,
    author: "Carlos M.",
    rating: 5,
    date: "15/03/2026",
    text: "Produto excelente! A qualidade da camisa é incrível, parece mesmo a original. Entrega foi rápida e o atendimento foi ótimo.",
    verified: true,
  },
  {
    id: 2,
    author: "Ana Paula S.",
    rating: 5,
    date: "20/03/2026",
    text: "Amei a camisa! Chegou bem embalada e no prazo. O tecido é de ótima qualidade. Recomendo muito!",
    verified: true,
  },
  {
    id: 3,
    author: "Roberto F.",
    rating: 4,
    date: "25/03/2026",
    text: "Muito boa qualidade, superou minhas expectativas. O tamanho veio certinho conforme a tabela.",
    verified: true,
  },
  {
    id: 4,
    author: "Fernanda L.",
    rating: 5,
    date: "01/04/2026",
    text: "Comprei para presentear meu filho e ele adorou! A estampa é linda e o material é resistente.",
    verified: true,
  },
  {
    id: 5,
    author: "Marcos T.",
    rating: 5,
    date: "03/04/2026",
    text: "Já é minha terceira compra aqui. Sempre entregam no prazo e a qualidade é sempre excelente!",
    verified: true,
  },
];

// Formatar preço
export const formatPrice = (price: number): string => {
  return (price / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};
