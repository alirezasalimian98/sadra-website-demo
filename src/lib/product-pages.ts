export interface ProductPageData {
  slug: string;
  name: string;
  // We'll add more sections later when you provide content
}

export const PRODUCT_PAGES: ProductPageData[] = [
  {
    slug: "sadra",
    name: "صدرا",
  },
  {
    slug: "ahanafzar",
    name: "آهن افزار",
  },
  {
    slug: "movadian",
    name: "سامانه مودیان",
  },
];

// Helper function to get product page data by slug
export function getProductPageBySlug(
  slug: string,
): ProductPageData | undefined {
  return PRODUCT_PAGES.find((product) => product.slug === slug);
}

// Helper function for generateStaticParams
export function getAllProductSlugs() {
  return PRODUCT_PAGES.map((product) => product.slug);
}
