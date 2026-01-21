"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CategorySidebarProps {
  selectedCategory?: string;
  onCategorySelect?: (category: string) => void;
}

const categoryData = {
  "All Electronics": {
    count: 30,
    subcategories: [
      { name: "Sensors", icon: "/Image/sensors.svg" },
      { name: "Kits", icon: "/Image/kits.svg" },
      { name: "Modules", icon: "/Image/moduless.svg" },
      { name: "Robotics", icon: "/Image/roboticss.svg" },
    ],
  },
  "New Arrivals": {
    count: 12,
    subcategories: [
      { name: "Latest Sensors", icon: "/Image/sensors.svg" },
      { name: "New Kits", icon: "/Image/kits.svg" },
      { name: "Recent Modules", icon: "/Image/moduless.svg" },
    ],
  },
  "Best Sellers": {
    count: 18,
    subcategories: [
      { name: "Popular Motors", icon: "/Image/roboticss.svg" },
      { name: "Top Kits", icon: "/Image/kits.svg" },
      { name: "Featured Sensors", icon: "/Image/sensors.svg" },
    ],
  },
};

export const CategorySidebar: React.FC<CategorySidebarProps> = ({
  selectedCategory = "All Electronics",
  onCategorySelect,
}) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    "All Electronics",
  ]);

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="w-96  p-6 ml-7  rounded-lg">
      <h3 className="text-white text-lg font-semibold mb-4">Categories</h3>
      <ul className="space-y-2">
        {Object.entries(categoryData).map(([category, data]) => (
          <li key={category}>
            <button
              onClick={() => toggleCategory(category)}
              className="w-full text-left px-3 py-2 rounded-md transition-colors text-gray-300 hover:bg-gray-800 hover:text-white flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                {category === "All Electronics" && (
                  <Image
                    src="/Image/Open.svg"
                    alt="electronics"
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                )}
                {category === "New Arrivals" && (
                  <Image
                    src="/Image/new.svg"
                    alt="new arrivals"
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                )}
                {category === "Best Sellers" && (
                  <Image
                    src="/Image/Best.svg"
                    alt="best sellers"
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                )}
                <span>{category}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">{data.count}</span>
                {expandedCategories.includes(category) ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </div>
            </button>

            {expandedCategories.includes(category) && (
              <ul className="ml-4 mt-2 space-y-1">
                {data.subcategories.map((subcategory) => {
                  const subcategoryName =
                    typeof subcategory === "string"
                      ? subcategory
                      : subcategory.name;
                  const subcategoryIcon =
                    typeof subcategory === "object" ? subcategory.icon : null;

                  return (
                    <li key={subcategoryName}>
                      <button
                        onClick={() => onCategorySelect?.(subcategoryName)}
                        className={`w-full text-left px-3 py-1 rounded-md transition-colors text-sm flex items-center gap-2 ${
                          selectedCategory === subcategoryName
                            ? "bg-blue-600 text-white"
                            : "text-gray-400 hover:bg-gray-800 hover:text-white"
                        }`}
                      >
                        {subcategoryIcon && (
                          <Image
                            src={subcategoryIcon}
                            alt={subcategoryName}
                            width={16}
                            height={16}
                            className="w-4 h-4"
                          />
                        )}
                        <span>{subcategoryName}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
