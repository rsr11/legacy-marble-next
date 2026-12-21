import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { ALL_PRODUCTS } from "../../../lib/products";
import { SITE } from "../../../lib/site";

const ProductGallery = dynamic(() => import("../../../views/ProductGallery"));

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(ALL_PRODUCTS).map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = ALL_PRODUCTS[id];
  if (!product) return {};

  const url = `/products/${id}`;
  const title = `Marble ${product.name.replace("Marble ", "")} | ${SITE.name}, Makrana`;
  const description = product.description.slice(0, product.description.indexOf(".") + 1);
  const images = [{ url: product.heroImg, alt: product.name }];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: SITE.name, url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images: [product.heroImg] },
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  if (!ALL_PRODUCTS[id]) notFound();
  return <ProductGallery />;
}
