"use client";

import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);
  const hasImages = images && images.length > 0;
  const mainImage = hasImages ? images[activeImage] : null;

  return (
    <div className="space-y-4">
      {/* Main Image — Larger frame, no padding */}
      <div className="aspect-[4/3] md:aspect-square relative bg-stone-100 rounded-lg overflow-hidden shadow-sm flex items-center justify-center">
        {mainImage ? (
          <img
            src={mainImage}
            alt={productName}
            className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="text-gray-300 text-8xl">🪑</div>
        )}

        {/* Image counter badge */}
        {hasImages && images.length > 1 && (
          <div className="absolute top-4 right-4 bg-black/60 backdrop-blur text-white text-xs font-semibold px-3 py-1.5 rounded-full">
            {activeImage + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails — Elegant row */}
      {hasImages && images.length > 1 && (
        <div className="grid grid-cols-5 gap-2 md:gap-3">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImage(idx)}
              className={`aspect-square relative bg-stone-100 rounded overflow-hidden transition-all duration-300 flex items-center justify-center ${
                activeImage === idx
                  ? "ring-2 ring-amber-700 ring-offset-2"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`${productName} thumbnail ${idx + 1}`}
                className="w-full h-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}