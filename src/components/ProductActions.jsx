"use client";
import React, { useState } from "react";
import ProductOptions from "./ProductOptions";
import AddToCartButton from "./AddToCartButton";

const ProductActions = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);

  const handleSelectionChange = (selections) => {
    if (selections.color !== undefined) {
      setSelectedColor(selections.color);
    }
    if (selections.size !== undefined) {
      setSelectedSize(selections.size);
    }
    if (selections.quantity !== undefined) {
      setQuantity(selections.quantity);
    }
  };

  return (
    <>
      {/* product options */}
      <div className="mb-8">
        <ProductOptions
          product={product}
          onSelectionChange={handleSelectionChange}
        />
      </div>
      {/* add to cart button */}
      <div className="space-y-4 mb-8">
        <AddToCartButton
          product={product}
          selectedColor={selectedColor}
          selectedSize={selectedSize}
          quantity={quantity}
        />
      </div>
    </>
  );
};

export default ProductActions;
