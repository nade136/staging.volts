"use client";

import Image from "next/image";
import { useState } from "react";
import { ProductGrid } from "@/components";
import { Package, Calendar, Truck, Star } from "lucide-react";

type Product = {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  price: string;
  originalPrice: string;
  discount: string;
  rating: number;
  reviewCount: number;
  shipping: {
    package: string;
    delivery: string;
    date: string;
    carrier: string;
  };
  ratings: {
    overall: number;
    breakdown: { five: number; four: number; three: number; two: number; one: number };
  };
};

const ElectronicsProductDetailsDesktop = ({ productId }: { productId: string }) => {
  const [currentReviewPage, setCurrentReviewPage] = useState(1);

  const product: Product = {
    id: productId,
    title: "JGO DC12V Encoder Motor(110RPM)",
    description: "High-quality encoder motor for robotics projects",
    fullDescription:
      "Lorem ipsum dolor sit amet. Est perspiciatis sint in aperiam sint et doloribus iure? Vel delectus saepe ut blanditiis dolores et suscipit error. Sit dolor nemo At error quaerat eos quisquam pariatur et molestiae Quis",
    image: "/Image/encoder.svg",
    price: "$59.99KD",
    originalPrice: "$299.99KD",
    discount: "80% Discount",
    rating: 4.5,
    reviewCount: 1250,
    shipping: {
      package: "Regular Package",
      delivery: "10-12 Oct, 2025",
      date: "10-12 Oct, 2025",
      carrier: "FedEx",
    },
    ratings: {
      overall: 4.5,
      breakdown: { five: 65, four: 20, three: 10, two: 3, one: 2 },
    },
  };

  const products = [
    { id: "like1", title: "Joystick Module", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/joystick.svg", price: "$19.99KD", rating: 4.8, reviewCount: 1800 },
    { id: "like2", title: "Joystick Module", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/joystick.svg", price: "$19.99KD", rating: 4.8, reviewCount: 1800 },
    { id: "like3", title: "Joystick Module", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/joystick.svg", price: "$19.99KD", rating: 4.8, reviewCount: 1800 },
  ];

  const renderStars = (rating: number) => (
    Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-400"}`} />
    ))
  );

  return (
    <main className="hidden md:block min-h-screen bg-black pt-20">
      <section className="py-8 px-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-2xl font-bold mb-8">Product Review</h1>
        </div>
      </section>

      <section className="py-8 px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <div className="rounded-lg p-8">
                <div className="relative w-full h-96">
                  <Image src={product.image} alt={product.title} fill className="object-contain rounded-lg" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-lg p-6">
                <h2 className="text-white text-2xl font-bold mb-4">{product.title}</h2>
              </div>
              <div className="rounded-lg p-6">
                <p className="text-gray-300 text-lg leading-relaxed">{product.fullDescription}</p>
              </div>
              <div className="rounded-lg p-6">
                <div className="space-y-4">
                  <span className="text-white font-bold text-lg">Shipping Details</span>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="flex items-center gap-3">
                      <Image src="/Image/Discount.svg" alt="Discount" width={20} height={20} className="w-5 h-5" />
                      <span className="text-white font-bold">{product.discount}</span>
                    </div>
                    <div className="flex items-center gap-3"><Package className="w-5 h-5 text-gray-400" /><span className="text-white">{product.shipping.package}</span></div>
                    <div className="flex items-center gap-3"><Calendar className="w-5 h-5 text-gray-400" /><span className="text-white">{product.shipping.delivery}</span></div>
                    <div className="flex items-center gap-3"><Truck className="w-5 h-5 text-gray-400" /><span className="text-white">{product.shipping.carrier}</span></div>
                  </div>
                </div>
              </div>
              <button className="w-full bg-yellow-500 text-black py-4 px-6 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-colors">Buy Now</button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 px-20">
        <div className="rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">Product Ratings</h3>
              <div className="mb-4">
                <div className="text-4xl font-bold text-white mb-2">{product.ratings.overall}</div>
                <div className="flex mb-2">{renderStars(Math.floor(product.ratings.overall))}</div>
                <div className="text-gray-400 text-sm">Based on {product.reviewCount} reviews</div>
              </div>
            </div>
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">Reviews</h3>
              <div className="flex gap-2 mt-4">
                <button onClick={() => setCurrentReviewPage((p) => Math.max(1, p - 1))} className="px-3 py-2 rounded-md text-sm text-white hover:bg-gray-700">Previous</button>
                {[1, 2, 3].map((page) => (
                  <button key={page} onClick={() => setCurrentReviewPage(page)} className={`px-3 py-2 rounded-md text-sm font-medium ${currentReviewPage === page ? "bg-[#CCCCCC] text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white"}`}>{page}</button>
                ))}
                <span className="px-2 py-1 text-gray-400">...</span>
                <button onClick={() => setCurrentReviewPage(6)} className="px-3 py-2 rounded-md text-sm text-gray-300 hover:bg-gray-700 hover:text-white">6</button>
                <button onClick={() => setCurrentReviewPage((p) => p + 1)} className="px-3 py-2 rounded-md text-sm text-white hover:bg-gray-700">Next</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 px-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-white text-2xl font-bold mb-8">You Might Also Like</h2>
          <ProductGrid products={products} columns={3} layout="full-width" />
        </div>
      </section>
    </main>
  );
};

export default ElectronicsProductDetailsDesktop;
