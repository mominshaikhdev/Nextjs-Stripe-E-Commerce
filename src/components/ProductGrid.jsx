"use client";
import { useRouter, useSearchParams } from "next/navigation";

import React, { useState, useEffect } from "react";
import { products, categories } from "@/data/products";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products, initialCategory = "all" }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || initialCategory,
  );

  useEffect(() => {
    const category = searchParams.get("category") || "all";
    setSelectedCategory(category);
  }, [searchParams]);

  const handleCategoryChange = (categorySlug) => {
    setSelectedCategory(categorySlug);
    const params = new URLSearchParams(searchParams.toString());
    if(categorySlug === 'all'){
      params.delete('category');

    } else {
      params.set('category', categorySlug);

    }
    router.push(`/?${params.toString()}`, {scroll : false});
  };

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  console.log(filteredProducts);

  return (
    <>
      <div>
        <div className="mb-8 flex flex-wrap gap-4 border-b border-gray-200 pb-4">
          {categories.map((category) => (
            <button onClick={() => handleCategoryChange(category.slug)} key={category.slug} className={`font-medium transition-colors cursor-pointer ${selectedCategory === category.slug ? "text-indigo-600" : ""}`}>{category.name}</button>
          ))}
        </div>
        <div className="grid grid-cols1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product}/>
            ))
          }
        </div>
        {
          filteredProducts.length === 0 && (
            <div className=" text-gray-500">No products found in this category.</div>
          ) 
        }
      </div>
    </>
  );
};

export default ProductGrid;
