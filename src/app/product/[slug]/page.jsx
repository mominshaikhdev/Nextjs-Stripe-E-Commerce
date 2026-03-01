import ProductActions from "@/components/ProductActions";
import ProductImagesGallery from "@/components/ProductImagesGallery";
import { getProductBySlug } from "@/data/products";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { FiStar } from "react-icons/fi";

const ProductPage = async ({ params }) => {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }
  return (
    <>
      {/* breadcumb navigations */}
      <div className="bg-gray-50 border-b border-gray-200 ">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-gray-900 transition-colors">
              Home
            </Link>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>

            <Link href={`/?category=${product.category}`}>
              {product.category}
            </Link>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>

            <Link href={`/?category=${product.slug}`}>{product.name}</Link>
          </nav>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 grid-cols-1 mb-16">
          {/* Product images */}
          <div className="sticky top-8 self-start">
            <ProductImagesGallery
              images={product.images || [product.image]}
              productName={product.name}
            />
          </div>
          {/* Product info */}

          <div className="flex flex-col">
            {/* product title and price */}
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-4">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-1">
                <p className="text-4xl font-bold text-gray-800">
                  ${product.price.toFixed(2)}
                </p>
                <span className="text-lg font-normal text-gray-500">
                  {product.currency}
                </span>
              </div>
            </div>
            {/* rating provider */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, index) => (
                  <FiStar
                    key={index}
                    className="size-6 text-amber-300 fill-amber-300"
                  />
                ))}
              </div>
              <span className="text-gray-600 text-sm">(120 reviews)</span>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-green-600 font-medium">In Stock</span>
            </div>
            {/* product description */}
            <div className="mb-8">
              <p className="text-base leading-7 text-gray-600">{product.description}</p>
            </div>
            {/* product actions */}
            <ProductActions product={product}/>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductPage;
