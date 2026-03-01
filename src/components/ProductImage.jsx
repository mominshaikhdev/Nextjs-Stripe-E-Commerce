"use client";
import Image from "next/image";
import React, { useState } from "react";

const ProductImage = ({ src, alt, width, height, className, fallbackText }) => {
  const [imgSrc, setImageSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setImageSrc(
        `https://vai.placehold.com/${width}x${height}?text=${encodeURIComponent(fallbackText || alt)}`,
      );
    }
  };

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={handleError}
    />
  );
};

export default ProductImage;
