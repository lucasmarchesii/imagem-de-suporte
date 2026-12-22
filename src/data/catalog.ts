/**
 * Vitrine de afiliado da Sekai Paper.
 * Os produtos são vendidos e entregues pela loja parceira;
 * os links abaixo já levam o rastreio de afiliado. Preços são os vistos na
 * loja parceira e podem variar — a página do produto é a referência final.
 * Fotos do produto anunciado com ajuste leve de imagem; alguns itens seguem ilustrativos e estão marcados no texto alternativo. Confira cor, medidas e detalhes no anúncio.
 */

export type CategoryId =
  | "mochilas"
  | "cadernos"
  | "lancheiras"
  | "estojos"
  | "garrafas"
  | "acessorios"
  | "vestuario";

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
  kana: string;
  image: string;
};

export type CollectionId =
  | "one-piece"
  | "studio-ghibli"
  | "naruto"
  | "dragon-ball"
  | "jujutsu-kaisen"
  | "pokemon"
  | "demon-slayer";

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
  /** Preço anterior exibido no anúncio, em centavos, quando houver. */
  oldPrice?: number;
  /** Data em que o preço foi consultado (dd/mm/aaaa). Padrão: 21/12/2026. */
  priceCheckedAt?: string;
  image: string;
  imageAlt: string;
  summary: string;
  description: string;
  /** Prós / destaques para ajudar na decisão. */
  details: string[];
  /** Link de afiliado (já rastreado) para a loja parceira. */
  affiliateUrl: string;
  bestSeller: boolean;
  featured: boolean;
  isNew?: boolean;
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
    id: "cadernos",
    name: "Cadernos Anime",
    short: "Cadernos",
    kana: "ノート",
    image: "/produtos/kit-cadernos-one-piece.webp",
  },
  {
    id: "lancheiras",
    name: "Lancheiras Anime",
    short: "Lancheiras",
    kana: "ランチ",
    image: "/produtos/lancheira-naruto-akatsuki.webp",
  },
  {
    id: "estojos",
    name: "Estojos Temáticos",
    short: "Estojos",
    kana: "ペンケース",
    image: "/produtos/estojo-one-piece.webp",
  },
  {
    id: "garrafas",
    name: "Garrafas Anime",
    short: "Garrafas",
    kana: "ボトル",
    image: "/produtos/garrafa-luffy-gear5.webp",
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
    id: "pokemon",
    name: "Pokémon",
    theme: "Choque de fofura",
    description: "Amarelo elétrico e muita energia para capturar o ano letivo inteiro.",
    image: "/produtos/colecao-pokemon.webp",
  },
  {
    id: "demon-slayer",
    name: "Demon Slayer",
    theme: "Respiração e sakura",
    description: "Xadrez verde, bambu e flores de cerejeira para estudar com foco de caçador.",
    image: "/produtos/colecao-demon-slayer.webp",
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
    imageAlt: "Foto real da mochila escolar preta One Piece com LUFFY em laranja e logo no bolso frontal",
    summary:
      "Mochila juvenil reforçada, preta com detalhes em laranja, para escola, faculdade ou passeio.",
    description:
      "Para quem quer levar o Chapéu de Palha para a rotina: mochila escolar preta com visual de One Piece e detalhes em laranja, pensada para organizar o material do dia a dia com estilo. Confira medidas, compartimentos e avaliações antes de finalizar.",
    details: [
      "Visual One Piece em preto, fácil de combinar",
      "Modelo juvenil reforçado para uso diário",
      "Boa para escola, cursos e passeios",
      "Confira medidas e compartimentos no anúncio",
    ],
    affiliateUrl: "https://meli.la/2Na1Nuq",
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
      "Para quem carrega a papelaria inteira: estojo box grande no estilo 100 Pens, com visual de One Piece e espaço para organizar lápis, canetas, marca-textos e acessórios sem esmagar nada. Confira capacidade, divisórias e medidas antes de finalizar.",
    details: [
      "Formato box grande, estilo 100 Pens",
      "Espaço para muita caneta e lápis de cor",
      "Visual One Piece preto com laranja",
      "Confira divisórias e medidas no anúncio",
    ],
    affiliateUrl: "https://meli.la/1JhTP6L",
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
      "O caminho ninja na mochila: modelo preto com estampa do Naruto Uzumaki, em poliéster resistente e fecho em zíper, para escola e dia a dia. Confira capacidade, medidas (o anúncio indica cerca de 42 × 38 × 16 cm) e avaliações antes de finalizar.",
    details: [
      "Estampa do Naruto Uzumaki em preto",
      "Poliéster resistente com zíper",
      "Bolsos para organizar o material",
      "Confira medidas e capacidade no anúncio",
    ],
    affiliateUrl: "https://meli.la/1P2ErTp",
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
      "Foto real do estojo box preto e verde com Goku de perfil, de Dragon Ball Z",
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
      "Foto real das costas da camiseta oversized bege com estampa preta de Jujutsu Kaisen",
    summary: "Camiseta oversized bege de algodão com estampa de Jujutsu Kaisen.",
    description:
      "Fora da mochila, no look: camiseta oversized bege em malha de algodão com estampa de Jujutsu Kaisen, modelagem ampla e gola careca para o dia a dia. Confira a tabela de medidas (P ao GG), a estampa exata da variação escolhida e avaliações antes de finalizar.",
    details: [
      "Modelagem oversized, caimento amplo",
      "Malha de algodão com gola careca",
      "Bege fácil de combinar",
      "Confira tabela de medidas no anúncio",
    ],
    affiliateUrl: "https://meli.la/2DzRPMW",
    bestSeller: false,
    featured: false,
    createdAt: "2026-12-21",
  },
  {
    id: "kit-rodinha-naruto",
    slug: "kit-mochila-rodinha-naruto-lancheira-estojo",
    name: "Kit Mochila Rodinha Naruto + Lancheira + Estojo",
    category: "mochilas",
    collection: "naruto",
    price: 18890,
    image: "/produtos/kit-rodinha-naruto.webp",
    imageAlt:
      "Foto real do kit preto e laranja com mochila de rodinha, lancheira e estojo do Naruto",
    summary: "Kit completo de rodinha com lancheira e estojo combinando, para a criançada ninja.",
    description:
      "O kit que resolve a lista de uma vez: mochila de rodinha em preto e laranja com clima de Naruto, acompanhada de lancheira e estojo no mesmo tema. Rodinha poupa as costas nos dias de material pesado. Confira medidas, itens inclusos, variações e avaliações antes de finalizar.",
    details: [
      "Três peças combinando no mesmo tema",
      "Rodinha para os dias de mochila pesada",
      "Preto e laranja que disfarça o uso diário",
    ],
    affiliateUrl: "https://meli.la/1WP9ujL",
    bestSeller: false,
    featured: true,
    isNew: true,
    createdAt: "2026-12-21",
  },
  {
    id: "mochila-rodinha-pikachu",
    slug: "mochila-rodinha-pikachu",
    name: "Mochila Rodinha Pikachu",
    category: "mochilas",
    collection: "pokemon",
    price: 15344,
    oldPrice: 16500,
    image: "/produtos/mochila-rodinha-pikachu.webp",
    imageAlt:
      "Foto real da mochila de rodinha com colagem colorida de Pokémon e Pikachu no centro",
    summary: "Mochila de rodinha com colagem colorida de Pokémon e Pikachu no centro, impossível de perder de vista.",
    description:
      "Amarelo elétrico, orelhas no topo e raios por todo lado: a mochila de rodinha inspirada no Pikachu é daquelas que a criança escolhe sozinha e não quer largar. Confira medidas, compartimentos, variações e avaliações antes de finalizar.",
    details: [
      "Visual Pikachu em amarelo bem vivo",
      "Rodinha para aliviar o peso nas costas",
      "Fácil de reconhecer no meio da turma",
    ],
    affiliateUrl: "https://meli.la/2jPQyfR",
    bestSeller: false,
    featured: true,
    isNew: true,
    createdAt: "2026-12-21",
  },
  {
    id: "kit-cadernos-naruto-animativa",
    slug: "kit-4-cadernos-brochurao-naruto-animativa",
    name: "Kit 4 Cadernos Brochurão Naruto Animativa",
    category: "cadernos",
    collection: "naruto",
    price: 11990,
    image: "/produtos/kit-cadernos-naruto.webp",
    imageAlt:
      "Foto real das quatro capas dos cadernos brochurão Naruto Animativa",
    summary: "Kit com 4 cadernos brochurão do Naruto para cobrir as matérias do ano.",
    description:
      "Quatro cadernos grandes de uma vez, em laranja e preto com o clima ninja de Naruto: o tipo de kit que evita a correria de comprar caderno picado em janeiro. Confira número de folhas, pautado, capas da variação e avaliações antes de finalizar.",
    details: [
      "Quatro cadernos em uma compra só",
      "Formato brochurão, espaço de sobra",
      "Capas no tema Naruto",
    ],
    affiliateUrl: "https://meli.la/2MLnbar",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-21",
  },
  {
    id: "lancheira-naruto-akatsuki",
    slug: "lancheira-termica-naruto-akatsuki",
    name: "Lancheira Térmica Naruto Akatsuki",
    category: "lancheiras",
    collection: "naruto",
    price: 9592,
    oldPrice: 11990,
    image: "/produtos/lancheira-naruto-akatsuki.webp",
    imageAlt:
      "Foto real das costas da lancheira térmica Naruto Akatsuki, preta com alças vermelhas",
    summary: "Lancheira térmica preta com as nuvens vermelhas da Akatsuki.",
    description:
      "O lanche também entra no clima: lancheira térmica preta com as nuvens vermelhas da Akatsuki, para combinar com a mochila Naruto ou roubar a cena sozinha. Confira medidas, capacidade, revestimento interno e avaliações antes de finalizar.",
    details: [
      "Estampa Akatsuki em preto e vermelho",
      "Modelo térmico para o lanche do dia",
      "Combina com a mochila Naruto da vitrine",
    ],
    affiliateUrl: "https://meli.la/1iKborc",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-21",
  },
  {
    id: "kit-cadernos-one-piece",
    slug: "kit-5-cadernos-brochura-one-piece",
    name: "Kit 5 Cadernos Brochura One Piece",
    category: "cadernos",
    collection: "one-piece",
    price: 9428,
    oldPrice: 18000,
    image: "/produtos/kit-cadernos-one-piece.webp",
    imageAlt:
      "Foto real das capas dos cadernos brochura One Piece da linha do kit",
    summary: "Kit com 5 cadernos brochura de One Piece, um para cada frente da tripulação.",
    description:
      "Cinco cadernos com o espírito pirata de One Piece para organizar as matérias sem misturar tudo no mesmo lugar. Kit assim costuma sair bem mais em conta que caderno avulso. Confira folhas, capas, pautado e avaliações antes de finalizar.",
    details: [
      "Cinco cadernos para separar as matérias",
      "Capas no tema One Piece",
      "Kit prático para o ano inteiro",
    ],
    affiliateUrl: "https://meli.la/2voyZuh",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-21",
  },
  {
    id: "caderno-demon-slayer-tilibra",
    slug: "caderno-universitario-demon-slayer-tilibra-10-materias",
    name: "Caderno Universitário Demon Slayer Tilibra 10 Matérias",
    category: "cadernos",
    collection: "demon-slayer",
    price: 6260,
    image: "/produtos/caderno-demon-slayer.webp",
    imageAlt:
      "Foto real de uma capa do caderno universitário Demon Slayer Tilibra de 10 matérias",
    summary: "Caderno universitário Tilibra de 10 matérias com os personagens de Demon Slayer na capa.",
    description:
      "O caderno sério da vitrine: universitário de 10 matérias com o xadrez verde e as ondas que remetem a Demon Slayer, para quem leva a escola (ou a faculdade) no modo caçador. Confira folhas, divisórias, capa da variação e avaliações antes de finalizar.",
    details: [
      "10 matérias em um caderno só",
      "Xadrez verde marcante de Demon Slayer",
      "Formato universitário para o dia a dia",
    ],
    affiliateUrl: "https://meli.la/24rqDwB",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-21",
  },
  {
    id: "luminaria-led-naruto",
    slug: "luminaria-led-3d-naruto",
    name: "Luminária LED 3D Naruto",
    category: "acessorios",
    collection: "naruto",
    price: 5990,
    image: "/produtos/luminaria-naruto.webp",
    imageAlt:
      "Luminária LED laranja em silhueta de herói ninja acesa sobre mesa de estudos (imagem ilustrativa)",
    summary: "Luminária LED em silhueta ninja para deixar a mesa de estudos com aura.",
    description:
      "Não é item da lista escolar, é item de quarto: luminária LED com silhueta em clima Naruto para acompanhar leitura, estudo e maratona de episódio. Confira tamanho, cores de luz, alimentação e avaliações antes de finalizar.",
    details: [
      "Luz decorativa para mesa ou cabeceira",
      "Silhueta ninja em laranja vibrante",
      "Presente fácil para fã de Naruto",
    ],
    affiliateUrl: "https://meli.la/2vMT4XN",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-21",
  },
  {
    id: "caneca-magica-one-piece",
    slug: "caneca-magica-one-piece-350ml",
    name: "Caneca Mágica One Piece 350 ml",
    category: "acessorios",
    collection: "one-piece",
    price: 3000,
    image: "/produtos/caneca-one-piece.webp",
    imageAlt:
      "Caneca preta com navio pirata e ondas revelados na estampa, soltando vapor (imagem ilustrativa)",
    summary: "Caneca mágica preta de One Piece que revela a arte com bebida quente.",
    description:
      "A caneca que vira truque: preta por fora, ela revela a arte em clima One Piece quando entra bebida quente. Perfeita para o café do estudo ou para presentear um fã. Confira capacidade, material, cuidados de lavagem e avaliações antes de finalizar.",
    details: [
      "Efeito mágico com bebida quente",
      "Tema pirata de One Piece",
      "Complemento barato para a mesa de estudos",
    ],
    affiliateUrl: "https://meli.la/2Gtxzny",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-21",
  },
  {
    id: "sketchbook-naruto",
    slug: "caderno-sketchbook-naruto-21x14",
    name: "Caderno Sketchbook Naruto 21x14 cm",
    category: "cadernos",
    collection: "naruto",
    price: 2450,
    image: "/produtos/sketchbook-naruto.webp",
    imageAlt:
      "Foto real do sketchbook Naruto de capa bege com elástico preto",
    summary: "Sketchbook compacto no clima Naruto para desenho, treino e anotações rápidas.",
    description:
      "Para rabiscar personagem, treinar traço ou guardar ideias no caminho: sketchbook em preto e laranja com o clima ninja de Naruto, em tamanho prático para levar na mochila. Confira tipo de folha, gramatura, quantidade de páginas e avaliações antes de finalizar.",
    details: [
      "Formato compacto 21x14 cm, fácil de carregar",
      "Visual ninja em preto e laranja",
      "Bom para desenho, treino e anotações",
    ],
    affiliateUrl: "https://meli.la/1ABoSJ2",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-21",
  },
  {
    id: "etiquetas-naruto",
    slug: "100-etiquetas-adesivas-naruto",
    name: "100 Etiquetas Adesivas Naruto",
    category: "acessorios",
    collection: "naruto",
    price: 2180,
    image: "/produtos/etiquetas-naruto.webp",
    imageAlt:
      "Cartelas de etiquetas adesivas coloridas com espirais, nuvens vermelhas e shurikens (imagem ilustrativa)",
    summary: "100 etiquetas adesivas no tema Naruto para identificar cadernos, livros e material.",
    description:
      "O detalhe que salva o material de sumir na sala: 100 etiquetas adesivas com o clima ninja de Naruto para marcar cadernos, livros, estojo e o que mais for para a escola. Confira tamanhos, modelos, material e avaliações antes de finalizar.",
    details: [
      "100 etiquetas em um pacote só",
      "Tema ninja para identificar o material",
      "Complemento barato para o kit escolar",
    ],
    affiliateUrl: "https://meli.la/2LmUV9o",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-21",
  },
  {
    id: "caderno-one-piece-1-materia",
    slug: "caderno-universitario-one-piece-1-materia-80-folhas",
    name: "Caderno Universitário One Piece 1 Matéria 80 Folhas",
    category: "cadernos",
    collection: "one-piece",
    price: 2094,
    oldPrice: 3490,
    image: "/produtos/caderno-one-piece-1-materia.webp",
    imageAlt:
      "Caderno universitário de espiral com navio pirata, ondas, chapéu de palha e mapa do tesouro (imagem ilustrativa)",
    summary: "Caderno universitário de 1 matéria e 80 folhas com navio pirata e ondas de One Piece.",
    description:
      "Um caderno só para a matéria favorita, com navio, ondas e mapa do tesouro no clima de One Piece. Formato universitário de 1 matéria para quem prefere separar tudo por caderno. Confira pautado, capa da variação, gramatura e avaliações antes de finalizar.",
    details: [
      "1 matéria com 80 folhas",
      "Formato universitário de espiral",
      "Capa pirata em azul, vermelho e dourado",
    ],
    affiliateUrl: "https://meli.la/1MLrxNa",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-21",
  },
  {
    id: "garrafa-luffy-gear5",
    slug: "garrafa-squeeze-aluminio-luffy-gear-5-one-piece",
    name: "Garrafa Squeeze Alumínio Luffy Gear 5 One Piece",
    category: "garrafas",
    collection: "one-piece",
    price: 6390,
    priceCheckedAt: "22/12/2026",
    image: "/produtos/garrafa-luffy-gear5.webp",
    imageAlt:
      "Garrafa squeeze de alumínio com estampa do Luffy em Gear 5, de One Piece (imagem ilustrativa)",
    summary: "Squeeze de alumínio com o Luffy em Gear 5 para acompanhar a rotina escolar.",
    description:
      "Hidratação no modo Gear 5: garrafa squeeze de alumínio com estampa do Luffy em sua forma mais livre, para levar na mochila para a escola, treino ou passeio. Confira capacidade, tipo de tampa e avaliações antes de finalizar.",
    details: [
      "Estampa Luffy Gear 5 bem chamativa",
      "Corpo de alumínio, leve para carregar",
      "Combina com a mochila One Piece da vitrine",
      "Confira capacidade e tampa no anúncio",
    ],
    affiliateUrl: "https://meli.la/1NrvLJx",
    bestSeller: false,
    featured: true,
    isNew: true,
    createdAt: "2026-12-22",
  },
  {
    id: "garrafa-naruto-500ml",
    slug: "squeeze-garrafa-sport-naruto-500ml-aluminio",
    name: "Squeeze Garrafa Sport Naruto 500ml Alumínio",
    category: "garrafas",
    collection: "naruto",
    price: 2990,
    priceCheckedAt: "22/12/2026",
    image: "/produtos/garrafa-naruto-500ml.webp",
    imageAlt:
      "Garrafa squeeze sport de alumínio laranja e preta no tema Naruto, 500ml (imagem ilustrativa)",
    summary: "Squeeze sport de alumínio de 500ml no tema Naruto, com tampa de rosca.",
    description:
      "A garrafa baratinha que resolve: squeeze sport de alumínio com 500ml e visual ninja em laranja e preto, tamanho prático para a mochila do dia a dia. Confira tampa, vedação e avaliações antes de finalizar.",
    details: [
      "500ml, tamanho prático para a escola",
      "Alumínio leve com tampa de rosca",
      "Preço amigo para completar o kit",
      "Confira vedação e avaliações no anúncio",
    ],
    affiliateUrl: "https://meli.la/2CJsocU",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-22",
  },
  {
    id: "garrafa-jujutsu-800ml",
    slug: "garrafa-inox-termica-800ml-jujutsu-kaisen",
    name: "Garrafa Inox Térmica 800ml Jujutsu Kaisen",
    category: "garrafas",
    collection: "jujutsu-kaisen",
    price: 5215,
    priceCheckedAt: "22/12/2026",
    image: "/produtos/garrafa-jujutsu-800ml.webp",
    imageAlt:
      "Garrafa térmica inox preta de 800ml com estampa sombria de Jujutsu Kaisen (imagem ilustrativa)",
    summary: "Garrafa térmica de inox com 800ml e visual sombrio de Jujutsu Kaisen.",
    description:
      "Para quem passa o dia fora: garrafa térmica de inox com 800ml e estampa no clima de Jujutsu Kaisen, capacidade de sobra para escola e treino. Confira tempo de conservação, tampa e avaliações antes de finalizar.",
    details: [
      "800ml de capacidade",
      "Inox térmico para o dia inteiro",
      "Visual sombrio de Jujutsu Kaisen",
      "Confira conservação e tampa no anúncio",
    ],
    affiliateUrl: "https://meli.la/2QWNaAX",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-22",
  },
  {
    id: "estojo-demon-slayer-clio",
    slug: "estojo-box-36-pens-demon-slayer-clio",
    name: "Estojo Box 36 Pens Demon Slayer Clio",
    category: "estojos",
    collection: "demon-slayer",
    price: 5975,
    priceCheckedAt: "22/12/2026",
    image: "/produtos/estojo-demon-slayer-clio.webp",
    imageAlt:
      "Estojo box verde xadrez e preto no tema Demon Slayer aberto com elásticos para canetas (imagem ilustrativa)",
    summary: "Estojo box estilo 36 Pens no tema Demon Slayer, para organizar muita caneta.",
    description:
      "Organização com respiração concentrada: estojo box no estilo 36 Pens com o xadrez verde de Demon Slayer, espaço para lápis, canetas e marca-textos sem bagunça. Confira capacidade, divisórias e medidas antes de finalizar.",
    details: [
      "Formato box estilo 36 Pens",
      "Xadrez verde marcante de Demon Slayer",
      "Combina com o caderno Demon Slayer da vitrine",
      "Confira divisórias e medidas no anúncio",
    ],
    affiliateUrl: "https://meli.la/1dwyeYc",
    bestSeller: false,
    featured: true,
    isNew: true,
    createdAt: "2026-12-22",
  },
  {
    id: "estojo-demon-slayer-preto",
    slug: "estojo-demon-slayer-preto-estampado",
    name: "Estojo Demon Slayer Preto Estampado",
    category: "estojos",
    collection: "demon-slayer",
    price: 5500,
    priceCheckedAt: "22/12/2026",
    image: "/produtos/estojo-demon-slayer-preto.webp",
    imageAlt:
      "Estojo escolar preto estampado no tema Demon Slayer com flores de cerejeira (imagem ilustrativa)",
    summary: "Estojo preto estampado no tema Demon Slayer, discreto por fora e fã por dentro.",
    description:
      "Para quem prefere o visual mais fechado: estojo preto com estampa no clima de Demon Slayer, prático para o material do dia a dia. Confira medidas, compartimentos e avaliações antes de finalizar.",
    details: [
      "Preto estampado, fácil de combinar",
      "Tema Demon Slayer sem exagero",
      "Confira compartimentos e medidas no anúncio",
    ],
    affiliateUrl: "https://meli.la/2GQ2xSN",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-22",
  },
  {
    id: "estojo-naruto-duplo",
    slug: "estojo-escolar-duplo-naruto-laranja",
    name: "Estojo Escolar Duplo Naruto Laranja",
    category: "estojos",
    collection: "naruto",
    price: 3590,
    priceCheckedAt: "22/12/2026",
    image: "/produtos/estojo-naruto-duplo.webp",
    imageAlt:
      "Estojo escolar duplo laranja e preto no tema Naruto com espiral (imagem ilustrativa)",
    summary: "Estojo duplo laranja no tema Naruto, com dois compartimentos para separar o material.",
    description:
      "Dois compartimentos, zero bagunça: estojo duplo em laranja e preto com o clima ninja de Naruto, para separar lápis de caneta e achar tudo rápido. Confira medidas e avaliações antes de finalizar.",
    details: [
      "Dois compartimentos com zíper",
      "Laranja ninja que se acha fácil na mochila",
      "Preço amigo para completar o kit Naruto",
      "Confira medidas no anúncio",
    ],
    affiliateUrl: "https://meli.la/32JEyEJ",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-22",
  },
  {
    id: "estojo-pokemon-iniciais",
    slug: "estojo-escolar-duplo-pokemon-iniciais-kanto",
    name: "Estojo Escolar Duplo Pokémon Iniciais Kanto",
    category: "estojos",
    collection: "pokemon",
    price: 11990,
    priceCheckedAt: "22/12/2026",
    image: "/produtos/estojo-pokemon-iniciais.webp",
    imageAlt:
      "Estojo escolar duplo amarelo no tema Pokémon com Pikachu e os iniciais de Kanto (imagem ilustrativa)",
    summary: "Estojo duplo com Pikachu e os iniciais de Kanto, para capturar a organização.",
    description:
      "O estojo para quem escolheu todos os iniciais: modelo duplo com o Pikachu e a turma de Kanto em cores vivas, dois compartimentos para organizar o material. Confira medidas, compartimentos e avaliações antes de finalizar.",
    details: [
      "Pikachu e iniciais de Kanto na estampa",
      "Dois compartimentos para organizar",
      "Combina com a mochila Pikachu da vitrine",
      "Confira medidas no anúncio",
    ],
    affiliateUrl: "https://meli.la/2pQAxFU",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-22",
  },
  {
    id: "estojo-jujutsu-gojo",
    slug: "estojo-jujutsu-kaisen-satoru-gojo-preto-estampado",
    name: "Estojo Jujutsu Kaisen Satoru Gojo Preto Estampado",
    category: "estojos",
    collection: "jujutsu-kaisen",
    price: 5000,
    priceCheckedAt: "22/12/2026",
    image: "/produtos/estojo-jujutsu-gojo.webp",
    imageAlt:
      "Estojo escolar preto estampado com o Gojo de cabelo branco e venda, de Jujutsu Kaisen (imagem ilustrativa)",
    summary: "Estojo preto estampado com o Gojo, o feiticeiro mais forte guardando suas canetas.",
    description:
      "Infinito de organização: estojo preto com estampa do Satoru Gojo, visual sombrio de Jujutsu Kaisen para o material do dia a dia. Confira medidas, compartimentos e avaliações antes de finalizar.",
    details: [
      "Estampa do Gojo em preto marcante",
      "Combina com a camiseta Jujutsu da vitrine",
      "Confira compartimentos e medidas no anúncio",
    ],
    affiliateUrl: "https://meli.la/1T6HRHJ",
    bestSeller: false,
    featured: false,
    isNew: true,
    createdAt: "2026-12-22",
  },
  {
    id: "mochila-luffy-gear5",
    slug: "mochila-escolar-one-piece-luffy-gear-5-impermeavel-preto",
    name: "Mochila Escolar One Piece Luffy Gear 5 Impermeável Preto",
    category: "mochilas",
    collection: "one-piece",
    price: 20360,
    priceCheckedAt: "22/12/2026",
    image: "/produtos/mochila-luffy-gear5.webp",
    imageAlt:
      "Mochila escolar preta impermeável com o Luffy em Gear 5 na frente, de One Piece (imagem ilustrativa)",
    summary: "Mochila preta impermeável com o Luffy em Gear 5, a mais chamativa da vitrine.",
    description:
      "A mochila de quem quer chegar chegando: modelo preto impermeável com o Luffy em Gear 5 em destaque, para escola e dia a dia sem medo de garoa no caminho. Confira medidas, compartimentos, material e avaliações antes de finalizar.",
    details: [
      "Luffy Gear 5 em destaque na frente",
      "Modelo impermeável para o dia a dia",
      "Preto que combina com tudo",
      "Confira medidas e compartimentos no anúncio",
    ],
    affiliateUrl: "https://meli.la/1auTK8Y",
    bestSeller: false,
    featured: true,
    isNew: true,
    createdAt: "2026-12-22",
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
