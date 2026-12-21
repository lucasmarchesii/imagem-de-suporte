/**
 * Dados de demonstração do catálogo.
 * O formato espelha as tabelas que serão criadas no banco (products, categories,
 * collections); a leitura passa sempre por `src/lib/catalog.ts`.
 */
import colAura from "@/assets/col-aura.jpg.asset.json";
import colEnergia from "@/assets/col-energia.jpg.asset.json";
import colHeroi from "@/assets/col-heroi.jpg.asset.json";
import colMonstrinhos from "@/assets/col-monstrinhos.jpg.asset.json";
import colNinja from "@/assets/col-ninja.jpg.asset.json";
import colOni from "@/assets/col-oni.jpg.asset.json";
import colPirata from "@/assets/col-pirata.jpg.asset.json";
import pCadernoAura from "@/assets/p-caderno-aura.jpg.asset.json";
import pCadernoShinobi from "@/assets/p-caderno-shinobi.jpg.asset.json";
import pCanetas from "@/assets/p-canetas-ondas.jpg.asset.json";
import pEstojoEnergia from "@/assets/p-estojo-energia.jpg.asset.json";
import pEstojoMonstrinhos from "@/assets/p-estojo-monstrinhos.jpg.asset.json";
import pGarrafa from "@/assets/p-garrafa-heroi.jpg.asset.json";
import pKitHeroi from "@/assets/p-kit-heroi.jpg.asset.json";
import pKitShinobi from "@/assets/p-kit-shinobi.jpg.asset.json";
import pMarcaTexto from "@/assets/p-marcatexto-pirata.jpg.asset.json";
import pMochilaOni from "@/assets/p-mochila-oni.jpg.asset.json";
import pMochilaPirata from "@/assets/p-mochila-pirata.jpg.asset.json";
import pSqueeze from "@/assets/p-squeeze-nuvem.jpg.asset.json";

export type CategoryId = "cadernos" | "mochilas" | "estojos" | "garrafas" | "canetas" | "kits";

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
  kana: string;
  image: string;
};

export type CollectionId =
  | "naruto"
  | "dragon-ball"
  | "one-piece"
  | "demon-slayer"
  | "jujutsu-kaisen"
  | "pokemon"
  | "my-hero-academia";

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
  /** Preço atual, em centavos. */
  price: number;
  /** Preço "de", em centavos, quando há promoção. */
  compareAt: number | null;
  image: string;
  summary: string;
  description: string;
  details: string[];
  bestSeller: boolean;
  featured: boolean;
  /** Data de entrada no catálogo (ISO), usada na ordenação por novidades. */
  createdAt: string;
  variant: { label: string; options: string[] } | null;
};

export const categories: Category[] = [
  { id: "cadernos", name: "Cadernos de Anime", short: "Cadernos", kana: "ノート", image: pCadernoShinobi.url },
  { id: "mochilas", name: "Mochilas Geek", short: "Mochilas", kana: "リュック", image: pMochilaPirata.url },
  { id: "estojos", name: "Estojos Temáticos", short: "Estojos", kana: "ペンケース", image: pEstojoEnergia.url },
  { id: "garrafas", name: "Garrafas e Squeezes", short: "Garrafas", kana: "ボトル", image: pGarrafa.url },
  { id: "canetas", name: "Canetas e Acessórios", short: "Canetas", kana: "ペン", image: pCanetas.url },
  { id: "kits", name: "Kits Escolares", short: "Kits", kana: "セット", image: pKitShinobi.url },
];

export const collections: Collection[] = [
  {
    id: "naruto",
    name: "Naruto",
    theme: "Caminho ninja",
    description: "Folhas ao vento, shurikens e muito laranja para quem nunca desiste.",
    image: colNinja.url,
  },
  {
    id: "dragon-ball",
    name: "Dragon Ball",
    theme: "Aura guerreira",
    description: "Energia dourada e raios para um ano letivo acima de 8 mil.",
    image: colAura.url,
  },
  {
    id: "one-piece",
    name: "One Piece",
    theme: "Rota dos piratas",
    description: "Navios, ondas e bússolas para quem busca o próprio tesouro.",
    image: colPirata.url,
  },
  {
    id: "demon-slayer",
    name: "Demon Slayer",
    theme: "Caçadores de onis",
    description: "Ondas em estilo ukiyo-e, glicínias e lâminas sob a lua cheia.",
    image: colOni.url,
  },
  {
    id: "jujutsu-kaisen",
    name: "Jujutsu Kaisen",
    theme: "Energia amaldiçoada",
    description: "Chamas roxas e azul elétrico para um visual sombrio e urbano.",
    image: colEnergia.url,
  },
  {
    id: "pokemon",
    name: "Pokémon",
    theme: "Monstrinhos de bolso",
    description: "Criaturas fofas e coloridas para colecionar em cada matéria.",
    image: colMonstrinhos.url,
  },
  {
    id: "my-hero-academia",
    name: "My Hero Academia",
    theme: "Herói em treinamento",
    description: "Impacto de quadrinhos para quem vai além todos os dias.",
    image: colHeroi.url,
  },
];

export const products: Product[] = [
  {
    id: "caderno-shinobi",
    slug: "caderno-universitario-shinobi-10-materias",
    name: "Caderno Universitário Shinobi 10 Matérias",
    category: "cadernos",
    collection: "naruto",
    price: 3990,
    compareAt: 4990,
    image: pCadernoShinobi.url,
    summary: "Capa dura, 160 folhas e divisórias ilustradas.",
    description:
      "Um caderno para quem leva o caminho ninja a sério. Capa dura com laminação fosca, espiral reforçado e 160 folhas pautadas de 75 g/m² que não deixam a caneta vazar. As dez divisórias trazem ilustrações exclusivas com folhas ao vento e shurikens.",
    details: ["160 folhas pautadas 75 g/m²", "Capa dura com laminação fosca", "Bolsa plástica interna", "Formato 20 × 27,5 cm"],
    bestSeller: true,
    featured: true,
    createdAt: "2026-11-02",
    variant: { label: "Modelo", options: ["Laranja ninja", "Preto noturno"] },
  },
  {
    id: "caderno-aura",
    slug: "caderno-capa-dura-aura-guerreira",
    name: "Caderno Capa Dura Aura Guerreira",
    category: "cadernos",
    collection: "dragon-ball",
    price: 3490,
    compareAt: null,
    image: pCadernoAura.url,
    summary: "1 matéria, 80 folhas e capa com verniz localizado.",
    description:
      "A explosão de energia dourada da capa ganha brilho com verniz localizado. São 80 folhas pautadas, ideais para a matéria favorita ou para anotações rápidas, com cantos arredondados que resistem ao vai e vem da mochila.",
    details: ["80 folhas pautadas", "Verniz localizado na capa", "Cantos arredondados", "Formato 20 × 27,5 cm"],
    bestSeller: false,
    featured: false,
    createdAt: "2026-12-05",
    variant: null,
  },
  {
    id: "mochila-pirata",
    slug: "mochila-rota-dos-piratas-22l",
    name: "Mochila Rota dos Piratas 22L",
    category: "mochilas",
    collection: "one-piece",
    price: 15990,
    compareAt: 18990,
    image: pMochilaPirata.url,
    summary: "Compartimento para notebook e tecido resistente à água.",
    description:
      "Feita para carregar o material de uma aventura inteira. Tecido resistente à água, compartimento acolchoado para notebook de até 15,6\", alças anatômicas e bolso frontal organizador. A estampa do navio sobre as ondas é sublimada e não desbota.",
    details: ["Capacidade de 22 litros", "Compartimento para notebook até 15,6\"", "Tecido resistente à água", "Alças e costas acolchoadas"],
    bestSeller: true,
    featured: true,
    createdAt: "2026-10-18",
    variant: { label: "Cor", options: ["Azul-marinho", "Vermelho"] },
  },
  {
    id: "mochila-oni",
    slug: "mochila-cacadores-de-onis-24l",
    name: "Mochila Caçadores de Onis 24L",
    category: "mochilas",
    collection: "demon-slayer",
    price: 19990,
    compareAt: null,
    image: pMochilaOni.url,
    summary: "Ondas em estilo ukiyo-e e três compartimentos.",
    description:
      "Ondas em estilo de gravura japonesa e glicínias atravessam toda a mochila. São três compartimentos com zíper reforçado, bolsos laterais em tela para garrafa e alça de mão emborrachada.",
    details: ["Capacidade de 24 litros", "Três compartimentos", "Bolsos laterais para garrafa", "Zíperes reforçados"],
    bestSeller: false,
    featured: true,
    createdAt: "2026-12-12",
    variant: null,
  },
  {
    id: "estojo-energia",
    slug: "estojo-duplo-energia-amaldicoada",
    name: "Estojo Duplo Energia Amaldiçoada",
    category: "estojos",
    collection: "jujutsu-kaisen",
    price: 4990,
    compareAt: 5990,
    image: pEstojoEnergia.url,
    summary: "Dois zíperes, elásticos internos e muito espaço.",
    description:
      "Dois compartimentos independentes para separar canetas de lápis de cor sem bagunça. Por dentro, elásticos seguram até 12 canetas no lugar. Por fora, chamas roxas e azul elétrico em tecido resistente.",
    details: ["Dois compartimentos com zíper", "Elásticos para 12 canetas", "Tecido de poliéster reforçado", "22 × 9 × 7 cm"],
    bestSeller: true,
    featured: false,
    createdAt: "2026-11-20",
    variant: null,
  },
  {
    id: "estojo-monstrinhos",
    slug: "estojo-box-monstrinhos-de-bolso",
    name: "Estojo Box Monstrinhos de Bolso",
    category: "estojos",
    collection: "pokemon",
    price: 4490,
    compareAt: null,
    image: pEstojoMonstrinhos.url,
    summary: "Formato box que para em pé na carteira.",
    description:
      "O estojo box abre por cima e fica em pé na carteira, deixando tudo à mão. A estampa traz monstrinhos originais e estrelas em um amarelo que não passa despercebido.",
    details: ["Formato box com abertura superior", "Interior forrado", "Alça lateral", "20 × 8 × 8 cm"],
    bestSeller: false,
    featured: false,
    createdAt: "2026-11-28",
    variant: { label: "Cor", options: ["Amarelo", "Azul-céu"] },
  },
  {
    id: "garrafa-heroi",
    slug: "garrafa-termica-heroi-em-treinamento-500ml",
    name: "Garrafa Térmica Herói em Treinamento 500 ml",
    category: "garrafas",
    collection: "my-hero-academia",
    price: 7990,
    compareAt: null,
    image: pGarrafa.url,
    summary: "Aço inox, gelada por 12 h e quente por 6 h.",
    description:
      "Parede dupla de aço inox que mantém a bebida gelada por até 12 horas ou quente por até 6. Tampa de rosca à prova de vazamento e estampa em impressão UV que não descasca.",
    details: ["Aço inox com parede dupla", "Capacidade de 500 ml", "Livre de BPA", "Tampa à prova de vazamento"],
    bestSeller: true,
    featured: false,
    createdAt: "2026-11-10",
    variant: null,
  },
  {
    id: "squeeze-nuvem",
    slug: "squeeze-nuvem-dourada-700ml",
    name: "Squeeze Nuvem Dourada 700 ml",
    category: "garrafas",
    collection: "dragon-ball",
    price: 3290,
    compareAt: 3990,
    image: pSqueeze.url,
    summary: "Leve, com bico retrátil e alça de transporte.",
    description:
      "Squeeze leve para a educação física e os treinos. Bico retrátil com trava, alça de silicone e marcação de volume na lateral para acompanhar a hidratação ao longo do dia.",
    details: ["Capacidade de 700 ml", "Livre de BPA", "Bico retrátil com trava", "Pode ir à lava-louças"],
    bestSeller: false,
    featured: false,
    createdAt: "2026-10-30",
    variant: null,
  },
  {
    id: "canetas-ondas",
    slug: "kit-canetas-gel-respiracao-das-aguas",
    name: "Kit Canetas Gel Respiração das Águas (6 cores)",
    category: "canetas",
    collection: "demon-slayer",
    price: 2990,
    compareAt: null,
    image: pCanetas.url,
    summary: "Ponta 0,5 mm, secagem rápida e escrita macia.",
    description:
      "Seis canetas em gel com ponta fina de 0,5 mm e tinta de secagem rápida, ótimas para resumos e mapas mentais. Cada corpo tem um padrão japonês diferente.",
    details: ["6 cores", "Ponta 0,5 mm", "Tinta gel de secagem rápida", "Corpo emborrachado"],
    bestSeller: true,
    featured: false,
    createdAt: "2026-11-15",
    variant: null,
  },
  {
    id: "marcatexto-pirata",
    slug: "marca-texto-pastel-rota-dos-piratas",
    name: "Marca-texto Pastel Rota dos Piratas (5 un.)",
    category: "canetas",
    collection: "one-piece",
    price: 2490,
    compareAt: null,
    image: pMarcaTexto.url,
    summary: "Tons pastel com ponta chanfrada.",
    description:
      "Cinco marca-textos em tons pastel que destacam sem agredir os olhos. Ponta chanfrada para traços finos ou grossos e estampas náuticas em cada caneta.",
    details: ["5 cores pastel", "Ponta chanfrada", "Tinta à base de água", "Não mancha o verso da folha"],
    bestSeller: false,
    featured: false,
    createdAt: "2026-12-08",
    variant: null,
  },
  {
    id: "kit-shinobi",
    slug: "kit-escolar-shinobi-completo",
    name: "Kit Escolar Shinobi Completo",
    category: "kits",
    collection: "naruto",
    price: 22990,
    compareAt: 27990,
    image: pKitShinobi.url,
    summary: "Mochila, caderno, estojo e garrafa combinando.",
    description:
      "Tudo o que você precisa para o primeiro dia de aula, com a mesma estampa em todos os itens: mochila de 22 litros, caderno de 10 matérias, estojo duplo e garrafa de 500 ml.",
    details: ["Mochila 22 L", "Caderno universitário 10 matérias", "Estojo duplo", "Garrafa 500 ml"],
    bestSeller: true,
    featured: true,
    createdAt: "2026-12-01",
    variant: null,
  },
  {
    id: "kit-heroi",
    slug: "kit-escolar-heroi-em-treinamento",
    name: "Kit Escolar Herói em Treinamento",
    category: "kits",
    collection: "my-hero-academia",
    price: 20990,
    compareAt: 24990,
    image: pKitHeroi.url,
    summary: "Kit de 4 peças com estampa de impacto.",
    description:
      "Um kit completo em verde, vermelho e branco, com o impacto dos quadrinhos em cada peça: mochila, caderno, estojo e garrafa térmica.",
    details: ["Mochila 22 L", "Caderno universitário 10 matérias", "Estojo box", "Garrafa térmica 500 ml"],
    bestSeller: false,
    featured: true,
    createdAt: "2026-12-15",
    variant: null,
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
