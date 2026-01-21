"use client";

import React from "react";
import { ProductCard } from "./ProductCard";

interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  price: string;
  rating: number;
  reviewCount: number;
}

interface ProductGridProps {
  // Backward compatibility - existing sidebar usage
  leftProducts?: Product[];
  // New flexible props
  products?: Product[];
  columns?: 1 | 2 | 3 | 4;
  layout?: "sidebar" | "full-width";
  onAddToCart?: (id: string) => void;
  onBuyNow?: (id: string) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  leftProducts,
  products,
  columns = 2,
  layout = "sidebar",
  onAddToCart,
  onBuyNow,
}) => {
  // Use leftProducts if provided (backward compatibility), otherwise use products
  const displayProducts = leftProducts || products || [];

  // Determine grid columns based on layout and columns prop
  const getGridCols = () => {
    if (layout === "sidebar") {
      return "grid-cols-2"; // Keep existing sidebar layout
    }
    // Keep single column through tablet; expand only at xl to align with wrappers
    switch (columns) {
      case 1:
        return "grid-cols-1";
      case 2:
        return "grid-cols-1 xl:grid-cols-2";
      case 3:
        return "grid-cols-1 xl:grid-cols-3";
      case 4:
        return "grid-cols-1 xl:grid-cols-4";
      default:
        return "grid-cols-1";
    }
  };

  // Determine container structure based on layout
  if (layout === "sidebar") {
    // Keep existing sidebar structure exactly as it was
    return (
      <div className="flex-1 flex ">
        {/* Left Container */}
        <div className="flex-1">
          <div className={`grid ${getGridCols()} gap-4`}>
            {displayProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // New full-width layout for 3x3 grids
  return (
    <div className={`grid ${getGridCols()} gap-6`}>
      {displayProducts.map((product) => (
        <ProductCard
          key={product.id}
          {...product}
          onAddToCart={onAddToCart}
          onBuyNow={onBuyNow}
        />
      ))}
    </div>
  );
};
