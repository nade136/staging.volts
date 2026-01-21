"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

interface ProductCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  price: string;
  rating: number;
  reviewCount: number;
  onAddToCart?: (id: string) => void;
  onBuyNow?: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  description,
  image,
  price,
  rating,
  reviewCount,
  onAddToCart,
  onBuyNow,
}) => {
  const reduce = useReducedMotion();
  return (
    <Link href={`/electronics/product/${id}`}>
      <motion.div
        className="bg-[#121212] w-full max-w-[370px] rounded-lg h-[420px] hover:bg-gray-700 transition-colors cursor-pointer mx-auto"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={reduce ? {} : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative w-full h-48 mb-4">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover rounded-md"
          />
        </div>
        <div className="p-4">
          <h3 className="text-white text-lg font-semibold mb-2">{title}</h3>

          <p className="text-gray-400 text-sm mb-3 line-clamp-2">
            {description}
          </p>

          <div className="flex items-center mb-3">
            <span className="text-yellow-400 text-sm">★</span>
            <span className="text-white text-sm ml-1">{rating}</span>
            <span className="text-gray-400 text-sm ml-1">
              | {reviewCount} Reviews
            </span>
            <span className="text-[#FDFDFD] font-medium text-xl ml-20">
              {price}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                onAddToCart?.(id);
              }}
              className="flex-1 bg-[#CCCCCC] text-white py-2 px-4 rounded-full hover:bg-gray-500 transition-colors"
            >
              Add to Cart
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                onBuyNow?.(id);
              }}
              className="flex-1 bg-yellow-500 text-black py-2 px-4 rounded-full hover:bg-yellow-400 transition-colors font-semibold"
            >
              Buy Now
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
