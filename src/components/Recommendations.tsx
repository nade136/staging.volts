"use client";

import React from "react";
import Image from "next/image";

interface RecommendationProduct {
  id: string;
  title: string;
  description: string;
  image: string;
  price: string;
  rating: number;
  reviewCount: number;
  tag: string;
  tagColor: string;
}

interface RecommendationsProps {
  products: RecommendationProduct[];
  onAddToCart?: (id: string) => void;
  onBuyNow?: (id: string) => void;
}

export const Recommendations: React.FC<RecommendationsProps> = ({
  products,
  onAddToCart,
  onBuyNow,
}) => {
  return (
    <div className="py-10">
      <h2 className="text-white text-2xl font-bold mb-8">
        Explore Recommendations
      </h2>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 justify-items-center xl:justify-items-stretch">
        {products.map((product) => (
          <div key={product.id} className="relative">
            {/* Product Card with Tag */}
            <div className="bg-[#121212] w-full max-w-[370px] rounded-lg h-[420px] hover:bg-gray-700 transition-colors">
              {/* Tag */}
              <div className="absolute top-2 right-14 z-10">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium text-white`}
                  style={{ backgroundColor: product.tagColor }}
                >
                  {product.tag}
                </span>
              </div>

              {/* Product Image */}
              <div className="relative w-full h-48 mb-4">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover rounded-md"
                />
              </div>

              {/* Product Info */}
              <div className="p-4">
                {" "}
                <h3 className="text-white text-lg font-semibold mb-2">
                  {product.title}
                </h3>
                <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <span className="text-yellow-400 text-sm">★</span>
                  <span className="text-white text-sm ml-1">
                    {product.rating}
                  </span>
                  <span className="text-gray-400 text-sm ml-1">
                    | {product.reviewCount} Reviews
                  </span>
                  <span className="text-[#FDFDFD] font-medium text-xl ml-20">
                    {product.price}
                  </span>
                </div>
                {/* Price */}
                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => onAddToCart?.(product.id)}
                    className="flex-1 bg-[#CCCCCC] text-white py-2 px-4 rounded-full hover:bg-gray-500 transition-colors"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => onBuyNow?.(product.id)}
                    className="flex-1 bg-yellow-500 text-black py-2 px-4 rounded-full hover:bg-yellow-400 transition-colors font-semibold"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
