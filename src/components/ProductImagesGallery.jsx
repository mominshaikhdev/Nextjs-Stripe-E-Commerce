"use client";

import React, { useState } from "react";
import ProductImage from "./ProductImage";

const ProductImagesGallery = ({ images, productName }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const displayImage = images.length > 0 ? images : [];
  const selectedImage = displayImage[selectedImageIndex] || "";
  if (displayImage.length === 0) {
    return null;
  }

  const handleThumbnailClick = (index) => {
    setSelectedImageIndex(index);
  };

  return (
    <div className="space-y-6">
      {/* main image */}
      <div className="aspect-square w-full overflow-hidden rounded-xl bg-gray-100 shadow-sm border border-b border-gray-200">
        <div key={selectedImageIndex} className="w-full h-full animate-fade-in">
          <ProductImage
            src={selectedImage}
            alt={`${productName} Image ${selectedImageIndex + 1}`}
            width={800}
            height={800}
            className="h-full w-full object-cover object-center transition-opacity duration-300"
            fallbackText={productName}
          />
        </div>
      </div>
      {/* thumbnail gallery */}
      {displayImage.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {displayImage.map((image, index) => (
            <button
              className={`aspect-square overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${selectedImageIndex === index ? "border-blue-500 shadow-md" : "border-gray-200 hover:shadow-lg"}`}
              key={index}
              onClick={() => {
                handleThumbnailClick(index);
              }}
            >
              <ProductImage
                src={image}
                alt={`${productName} Image ${index + 1}`}
                width={200}
                height={200}
                className={`h-full w-full object-cover object-center transition-opacity duration-300 cursor-pointer ${selectedImageIndex === index ? "opacity-100" : "opacity-70"}`}
                fallbackText={`${productName} Thumnail ${index + 1}`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImagesGallery;
