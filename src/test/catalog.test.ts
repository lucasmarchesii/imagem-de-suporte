import { describe, expect, it } from "vitest";

import { categories, collections, products } from "@/data/catalog";

describe("catálogo de afiliado", () => {
  it("tem os 6 produtos reais com link de afiliado rastreado", () => {
    expect(products).toHaveLength(6);
    expect(new Set(products.map((product) => product.affiliateUrl)).size).toBe(6);
    for (const product of products) {
      expect(product.affiliateUrl).toMatch(/^https:\/\/meli\.la\//);
      expect(product.price).toBeGreaterThan(0);
      expect(product.image).toMatch(/^\/produtos\//);
    }
  });

  it("usa categorias e coleções existentes, sem slug repetido", () => {
    const categoryIds = new Set(categories.map((item) => item.id));
    const collectionIds = new Set(collections.map((item) => item.id));
    const slugs = new Set(products.map((item) => item.slug));
    expect(slugs.size).toBe(products.length);
    for (const product of products) {
      expect(categoryIds.has(product.category)).toBe(true);
      expect(collectionIds.has(product.collection)).toBe(true);
    }
  });
});
