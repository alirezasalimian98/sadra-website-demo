import {
  CustomerReviewsSection,
  CustomVersionBanner,
  LogoSlider,
  ProductHero,
  ProductIncludesSection,
  ProductInfo,
  ProductPricingSection,
} from "@/components";
import ProductFAQ from "@/components/pages/landing/FAQSection";
import ProductVideoSection from "@/components/pages/products/ProductVideoSection";
import { getAllProductSlugs, getProductPageBySlug } from "@/lib/product-pages";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({
    slug,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const productPage = getProductPageBySlug(slug);

  if (!productPage) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background-50 flex flex-col " dir="rtl">
      {/* Hero Section */}
      <ProductHero productName={productPage.name} />

      {/* Logo Slider Section */}
      <LogoSlider />

      {/* Product Info Section */}
      <ProductInfo productName={productPage.name} />

      {/* More sections will go here */}
      <ProductPricingSection />
      <ProductIncludesSection />
      <CustomVersionBanner />
      <CustomerReviewsSection />
      <ProductVideoSection />
      <ProductFAQ />
    </main>
  );
}

// Generate metadata for each product page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const productPage = getProductPageBySlug(slug);

  if (!productPage) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${productPage.name} - محصولات ما`,
  };
}
