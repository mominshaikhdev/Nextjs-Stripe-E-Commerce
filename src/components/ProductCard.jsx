import Link from "next/link";
import React from "react";
import ProductImage from "./ProductImage";

const ProductCard = ({ product }) => {
  return (
    <Link href={`/product/${product.slug}`} className="group">
      <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
        <ProductImage
          src={product.image}
          alt={product.name}
          width={400}
          height={400}
          className="h-full w-full object-cover object-center transition-transform group-hover:scale-105"
          fallbackText={product.name}
        />
      </div>
      <div>
        <div className="mt-4">
          <h3 className="text-sm font-medium text-gray-900">{product.name}</h3>
          <p className="mt-1 text-sm font-semibold text-gray-800 ">
            ${product.price.toFixed(2)} {product.currency}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
