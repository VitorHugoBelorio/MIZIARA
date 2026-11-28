export const media = import.meta.env.BASE_URL + "miziara/";
export const homeUrl = import.meta.env.BASE_URL;
export const instagramUrl = "https://www.instagram.com/miziarafightwear/";

export const categories = ["Todos", "Fightwear", "Fitness", "Lifestyle"] as const;
export type Category = (typeof categories)[number];

export const catalogUrl = (category: Category = "Todos") =>
  homeUrl + (category === "Todos" ? "produtos" : category.toLowerCase());

export const collectionsUrl = homeUrl + "colecoes";
export const navigation = [
  { label: "Catálogo", href: catalogUrl() },
  ...categories.slice(1).map((category) => ({ label: category, href: catalogUrl(category) })),
  { label: "Coleções", href: collectionsUrl },
];

export const collections = [
  {
    id: "ryu",
    name: "Ryū",
    description: "Rash guards com o dragão estampado, em versões branca e Dragão Flamejante.",
    image: "ryu-editorial.webp",
    alt: "Atleta vestindo a Rash Guard Ryū Branca",
  },
  {
    id: "multiverso-pirata",
    name: "Multiverso Pirata",
    description: "Rash guard e short No-Gi em preto e vermelho, para usar juntos ou separados.",
    image: "pirata-editorial.webp",
    alt: "Conjunto Multiverso Pirata em preto e vermelho",
  },
] as const;

export const collectionUrl = (id: string) => catalogUrl("Fightwear") + "?colecao=" + encodeURIComponent(id);
export type Collection = (typeof collections)[number];

export function readStoreLocation(url: URL) {
  const path = url.pathname.replace(/\/$/, "");
  const category = categories.find((item) => item !== "Todos" && catalogUrl(item) === path);
  if (category) {
    const collection = category === "Fightwear"
      ? collections.find(({ id }) => id === url.searchParams.get("colecao"))
      : undefined;
    return { kind: "catalog", category, collection } as const;
  }
  if (path === catalogUrl()) return { kind: "catalog", category: "Todos" } as const;
  if (path === collectionsUrl) return { kind: "collections" } as const;
  return { kind: "home" } as const;
}

export type Product = {
  id: string;
  name: string;
  category: Exclude<Category, "Todos">;
  collection?: string;
  price: number;
  photos: [string, string];
  sizes: string[];
  label?: string;
};

// Recorte estático do catálogo público para a prévia. Estoque e preços serão
// consultados na API antes de habilitar vendas.
export const products: Product[] = [
  {
    id: "ryu",
    name: "Rash Guard Ryū Branca",
    category: "Fightwear",
    collection: "Ryū",
    price: 21090,
    photos: ["ryu.webp", "ryu-alt.webp"],
    sizes: [],
    label: "Esgotado",
  },
  {
    id: "pirata",
    name: "Short No-Gi Pirata",
    category: "Fightwear",
    collection: "Multiverso Pirata",
    price: 15990,
    photos: ["pirata.webp", "pirata-alt.webp"],
    sizes: ["PP", "P", "M", "G", "GG"],
    label: "Pré-venda",
  },
  {
    id: "canelado",
    name: "Conjunto Preto Canelado",
    category: "Fitness",
    price: 19589,
    photos: ["canelado.webp", "canelado-alt.webp"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: "camiseta",
    name: "Camiseta Algodão Premium Miziara",
    category: "Lifestyle",
    price: 12990,
    photos: ["camiseta.webp", "camiseta-alt.webp"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: "ryu-flame",
    name: "Rash Guard Ryū Dragão Flamejante",
    category: "Fightwear",
    collection: "Ryū",
    price: 22990,
    photos: ["ryu-flame.webp", "ryu-flame-alt.webp"],
    sizes: ["PP", "P", "M", "G", "GG", "EXG"],
    label: "Pré-venda",
  },
  {
    id: "rash-pirata",
    name: "Rash Guard Multiverso Pirata",
    category: "Fightwear",
    collection: "Multiverso Pirata",
    price: 22990,
    photos: ["rash-pirata.webp", "rash-pirata-alt.webp"],
    sizes: ["PP", "P", "M", "G", "GG", "EXG"],
    label: "Pré-venda",
  },
  {
    id: "canelado-marrom",
    name: "Conjunto Marrom Canelado",
    category: "Fitness",
    price: 19589,
    photos: ["canelado-marrom.webp", "canelado-marrom-alt.webp"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: "fitness-verde",
    name: "Conjunto Bicolor Verde Militar",
    category: "Fitness",
    price: 18589,
    photos: ["fitness-verde.webp", "fitness-verde-alt.webp"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: "oversized-dragon",
    name: "Camiseta Oversized Miziara Clássica Dragon",
    category: "Lifestyle",
    price: 14999,
    photos: ["oversized-dragon.webp", "oversized-dragon-alt.webp"],
    sizes: [],
    label: "Esgotado",
  },
  {
    id: "oversized-branca",
    name: "Camiseta Oversized Miziara Branca",
    category: "Lifestyle",
    price: 14999,
    photos: ["oversized-branca.webp", "oversized-branca-alt.webp"],
    sizes: [],
    label: "Esgotado",
  },
];

export const featuredProducts = products.slice(0, 4);

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});
export const formatPrice = (cents: number) => currency.format(cents / 100);

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function matchesProduct(product: Product, search: string) {
  const description = normalize(
    [product.name, product.category, product.collection].join(" "),
  );
  return normalize(search.trim()).split(/\s+/).every((word) => description.includes(word));
}
