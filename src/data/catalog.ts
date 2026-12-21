/**
 * Vitrine de afiliado da Sekai Paper.
 * Os produtos são vendidos e entregues pela loja parceira (Mercado Livre);
 * os links abaixo já levam o rastreio de afiliado. Preços são os vistos na
 * loja parceira e podem variar — a página do produto é a referência final.
 * As imagens são ilustrativas do tema/produto; confira as fotos reais no anúncio.
 */

export type CategoryId = "mochilas" | "estojos" | "acessorios" | "vestuario";

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
  kana: string;
  image: string;
};

export type CollectionId =
  "one-piece" | "studio-ghibli" | "naruto" | "dragon-ball" | "jujutsu-kaisen";

export type Collection = {
  id: CollectionId;
  name: string;
  theme: string;
  description: string;
  image: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  collection: CollectionId;
  /** Preço visto na loja parceira, em centavos. Pode variar. */
  price: number;
  image: string;
  imageAlt: string;
  summary: string;
  description: string;
  /** Prós / destaques para ajudar na decisão. */
  details: string[];
  /** Link de afiliado (já rastreado) para a loja parceira. */
  affiliateUrl: string;
  storeName: string;
  bestSeller: boolean;
  featured: boolean;
  createdAt: string;
};

export const categories: Category[] = [
  {
    id: "mochilas",
    name: "Mochilas Geek",
    short: "Mochilas",
    kana: "リュック",
    image: "/produtos/mochila-one-piece-luffy.webp",
  },
  {
    id: "estojos",
    name: "Estojos Temáticos",
    short: "Estojos",
    kana: "ペンケース",
    image: "/produtos/estojo-one-piece.webp",
  },
  {
    id: "acessorios",
    name: "Acessórios e Adesivos",
    short: "Acessórios",
    kana: "ステッカー",
    image: "/produtos/adesivos-ghibli.webp",
  },
  {
    id: "vestuario",
    name: "Vestuário Anime",
    short: "Vestuário",
    kana: "服",
    image: "/produtos/camiseta-jujutsu.webp",
  },
];

export const collections: Collection[] = [
  {
    id: "one-piece",
    name: "One Piece",
    theme: "Rota dos piratas",
    description: "Navios, ondas e o Chapéu de Palha para quem busca o próprio tesouro.",
    image: "/produtos/colecao-one-piece.jpg",
  },
  {
    id: "naruto",
    name: "Naruto",
    theme: "Caminho ninja",
    description: "Folhas ao vento e muito laranja para quem nunca desiste.",
    image: "/produtos/colecao-naruto.jpg",
  },
  {
    id: "dragon-ball",
    name: "Dragon Ball",
    theme: "Aura guerreira",
    description: "Energia dourada e raios para um ano letivo acima de 8 mil.",
    image: "/produtos/colecao-dragon-ball.jpg",
  },
  {
    id: "jujutsu-kaisen",
    name: "Jujutsu Kaisen",
    theme: "Energia amaldiçoada",
    description: "Chamas roxas e azul elétrico para um visual sombrio e urbano.",
    image: "/produtos/colecao-jujutsu.jpg",
  },
  {
    id: "studio-ghibli",
    name: "Studio Ghibli",
    theme: "Floresta mágica",
    description: "Castelos flutuantes, gatos pretos e aquele aconchego de filme favorito.",
    image: "/produtos/adesivos-ghibli.webp",
  },
];

export const products: Product[] = [
  {
    id: "mochila-one-piece-luffy",
    slug: "mochila-escolar-one-piece-luffy-preta",
    name: "Mochila Escolar One Piece Luffy Preta",
    category: "mochilas",
    collection: "one-piece",
    price: 12290,
    image: "/produtos/mochila-one-piece-luffy.webp",
    imageAlt: "Mochila escolar preta com estampa do Luffy, de One Piece (imagem ilustrativa)",
    summary:
      "Mochila juvenil reforçada, preta com detalhes em laranja, para escola, faculdade ou passeio.",
    description:
      "Para quem quer levar o Chapéu de Palha para a rotina: mochila escolar preta com visual de One Piece e detalhes em laranja, pensada para organizar o material do dia a dia com estilo. Confira medidas, compartimentos e avaliações na página do Mercado Livre antes de finalizar.",
    details: [
      "Visual One Piece em preto, fácil de combinar",
      "Modelo juvenil reforçado para uso diário",
      "Boa para escola, cursos e passeios",
      "Confira medidas e compartimentos no anúncio",
    ],
    affiliateUrl: "https://meli.la/2Na1Nuq",
    storeName: "Mercado Livre",
    bestSeller: true,
    featured: true,
    createdAt: "2026-12-21",
  },
  {
    id: "adesivos-studio-ghibli",
    slug: "kit-30-adesivos-studio-ghibli-prova-dagua",
    name: "Kit 30 Adesivos Studio Ghibli à prova d'água",
    category: "acessorios",
    collection: "studio-ghibli",
    price: 1990,
    image: "/produtos/adesivos-ghibli.webp",
    imageAlt:
      "Adesivos de vinil inspirados em filmes de fantasia japonesa ao lado de garrafa e caderno (imagem ilustrativa)",
    summary: "30 adesivos de vinil à prova d'água para garrafa, caderno, notebook e Kindle.",
    description:
      "O toque final barato que muda tudo: 30 adesivos com o clima dos filmes do Studio Ghibli para personalizar garrafa, caderno, notebook, celular e o que mais aparecer. Sendo à prova d'água, aguentam a garrafa suando e a mochila chovendo. Confira tamanhos e modelos exatos no anúncio.",
    details: [
      "30 adesivos em um kit só",
      "Vinil à prova d'água",
      "Perfeitos para garrafa, caderno e notebook",
      "Complemento ideal para qualquer kit escolar",
    ],
    affiliateUrl: "https://meli.la/1ZsupVn",
    storeName: "Mercado Livre",
    bestSeller: false,
    featured: true,
    createdAt: "2026-12-21",
  },
  {
    id: "estojo-one-piece-100-pens",
    slug: "estojo-escolar-one-piece-100-pens-box-grande",
    name: "Estojo Escolar One Piece 100 Pens Box Grande",
    category: "estojos",
    collection: "one-piece",
    price: 8599,
    image: "/produtos/estojo-one-piece.webp",
    imageAlt:
      "Estojo box grande preto e laranja aberto com canetas organizadas em elásticos (imagem ilustrativa)",
    summary:
      "Estojo box grande estilo 100 Pens, com espaço de sobra para lápis, canetas e marca-textos.",
    description:
      "Para quem carrega a papelaria inteira: estojo box grande no estilo 100 Pens, com visual de One Piece e espaço para organizar lápis, canetas, marca-textos e acessórios sem esmagar nada. Confira capacidade, divisórias e medidas na página do Mercado Livre.",
    details: [
      "Formato box grande, estilo 100 Pens",
      "Espaço para muita caneta e lápis de cor",
      "Visual One Piece preto com laranja",
      "Confira divisórias e medidas no anúncio",
    ],
    affiliateUrl: "https://meli.la/1JhTP6L",
    storeName: "Mercado Livre",
    bestSeller: true,
    featured: false,
    createdAt: "2026-12-21",
  },
  {
    id: "mochila-naruto-shippuden",
    slug: "mochila-bolsa-naruto-uzumaki-shippuden-preta",
    name: "Mochila Bolsa Naruto Uzumaki Shippuden Preta",
    category: "mochilas",
    collection: "naruto",
    price: 11750,
    image: "/produtos/mochila-naruto.jpg",
    imageAlt: "Mochila escolar preta com estampa do Naruto Uzumaki (imagem ilustrativa)",
    summary: "Mochila preta do Naruto em poliéster resistente, com bolsos e fecho em zíper.",
    description:
      "O caminho ninja na mochila: modelo preto com estampa do Naruto Uzumaki, em poliéster resistente e fecho em zíper, para escola e dia a dia. Confira capacidade, medidas (o anúncio indica cerca de 42 × 38 × 16 cm) e avaliações na página do Mercado Livre antes de comprar.",
    details: [
      "Estampa do Naruto Uzumaki em preto",
      "Poliéster resistente com zíper",
      "Bolsos para organizar o material",
      "Confira medidas e capacidade no anúncio",
    ],
    affiliateUrl: "https://meli.la/1P2ErTp",
    storeName: "Mercado Livre",
    bestSeller: true,
    featured: true,
    createdAt: "2026-12-21",
  },
  {
    id: "estojo-dragon-ball-goku",
    slug: "estojo-box-dragon-ball-z-goku-verde",
    name: "Estojo Box Dragon Ball Z Goku Verde",
    category: "estojos",
    collection: "dragon-ball",
    price: 7890,
    image: "/produtos/estojo-dragon-ball.webp",
    imageAlt:
      "Estojo box preto e verde com ilustração do Goku, de Dragon Ball Z (imagem ilustrativa)",
    summary: "Estojo box do Goku em poliéster, com zíper e elásticos organizadores.",
    description:
      "Energia de guerreiro para organizar a carteira: estojo box com o Goku em verde sobre preto, confeccionado em poliéster com fechamento em zíper e elásticos internos para manter tudo no lugar. Confira medidas e o que acompanha (lápis e canetas normalmente não inclusos) no anúncio.",
    details: [
      "Visual Goku verde sobre preto, bem marcante",
      "Poliéster com fechamento em zíper",
      "Elásticos internos organizadores",
      "Confira medidas e itens inclusos no anúncio",
    ],
    affiliateUrl: "https://meli.la/2eP13dX",
    storeName: "Mercado Livre",
    bestSeller: false,
    featured: true,
    createdAt: "2026-12-21",
  },
  {
    id: "camiseta-jujutsu-kaisen",
    slug: "camiseta-oversized-jujutsu-kaisen-bege",
    name: "Camiseta Oversized Jujutsu Kaisen Bege",
    category: "vestuario",
    collection: "jujutsu-kaisen",
    price: 5432,
    image: "/produtos/camiseta-jujutsu.webp",
    imageAlt:
      "Camiseta oversized bege com estampa de personagens de Jujutsu Kaisen nas costas (imagem ilustrativa)",
    summary: "Camiseta oversized bege de algodão com estampa de Jujutsu Kaisen.",
    description:
      "Fora da mochila, no look: camiseta oversized bege em malha de algodão com estampa de Jujutsu Kaisen, modelagem ampla e gola careca para o dia a dia. Confira a tabela de medidas (P ao GG), a estampa exata da variação escolhida e avaliações na página do Mercado Livre.",
    details: [
      "Modelagem oversized, caimento amplo",
      "Malha de algodão com gola careca",
      "Bege fácil de combinar",
      "Confira tabela de medidas no anúncio",
    ],
    affiliateUrl: "https://meli.la/2DzRPMW",
    storeName: "Mercado Livre",
    bestSeller: false,
    featured: false,
    createdAt: "2026-12-21",
  },
];

export const productsById: Record<string, Product> = Object.fromEntries(
  products.map((product) => [product.id, product]),
);

export function categoryName(id: CategoryId): string {
  return categories.find((category) => category.id === id)?.short ?? id;
}

export function collectionName(id: CollectionId): string {
  return collections.find((collection) => collection.id === id)?.name ?? id;
}
