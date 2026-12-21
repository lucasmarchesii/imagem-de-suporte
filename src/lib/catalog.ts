import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";

import { products, type Product } from "@/data/catalog";

/**
 * Camada de leitura do catálogo.
 * As páginas só conhecem estas funções e estes queryOptions; para ler do banco,
 * basta trocar o corpo de `fetchProducts` / `fetchProductBySlug` por uma função
 * de servidor, sem tocar nas telas.
 */
async function fetchProducts(): Promise<Product[]> {
  return products;
}

async function fetchProductBySlug(slug: string): Promise<Product> {
  const product = products.find((item) => item.slug === slug);
  if (!product) throw notFound();
  return product;
}

export const productsQuery = queryOptions({
  queryKey: ["products"],
  queryFn: fetchProducts,
  staleTime: 5 * 60 * 1000,
});

export const productQuery = (slug: string) =>
  queryOptions({
    queryKey: ["products", slug],
    queryFn: () => fetchProductBySlug(slug),
    staleTime: 5 * 60 * 1000,
  });
