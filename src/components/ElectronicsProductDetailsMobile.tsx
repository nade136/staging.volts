"use client";

import Image from "next/image";
import { useState } from "react";
import { ProductGrid } from "@/components";
import { Star, ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const ElectronicsProductDetailsMobile = ({
  productId,
}: {
  productId: string;
}) => {
  const [currentReviewPage, setCurrentReviewPage] = useState(1);
  const router = useRouter();

  const product = {
    id: productId,
    title: "JGO DC12V Encoder Motor (1110RPM)",
    description:
      "High-quality encoder motor for robotics projects. Perfect for Arduino and Raspberry Pi.",
    fullDescription:
      "Reviews Lorem ipsum dolor sit amet. Est perspiciatis sint in aperiam sint et doloribus iure? Vel delectus saepe ut blanditiis dolores et suscipit error.",
    image: "/Image/encoder.svg",
    price: "$59.99KD",
    discount: "80% Discount",
    shipping: {
      package: "Regular Package",
      delivery: "10-12 Oct, 2025",
      carrier: "FedEx",
    },
    ratings: { overall: 4.5 },
  };

  const likeProducts = [
    {
      id: "like1",
      title: "Joystick Module",
      description: "Sit deleniti consequuntur quo eius aliquid quo eaque",
      image: "/Image/joystick.svg",
      price: "$19.99KD",
      rating: 4.8,
      reviewCount: 1800,
    },
    {
      id: "like2",
      title: "Joystick Module",
      description: "Sit deleniti consequuntur quo eius aliquid quo eaque",
      image: "/Image/joystick.svg",
      price: "$19.99KD",
      rating: 4.8,
      reviewCount: 1800,
    },
  ];

  const Stars = ({ value }: { value: number }) => (
    <div className="flex">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < Math.floor(value) ? "text-yellow-400 fill-current" : "text-gray-500"}`}
        />
      ))}
    </div>
  );

  return (
    <main className="md:hidden bg-black min-h-screen pt-6 pb-10">
      <section className="px-4 relative">
        <button
          aria-label="Go back"
          onClick={() => router.back()}
          className="fixed left-3 top-20 z-[100] inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/70 text-white border border-white/20 backdrop-blur hover:bg-black/80"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="mx-auto w-full max-w-[344px]">
          <div className="bg-[#121212] rounded-lg p-3">
            <div className="relative w-full h-56 rounded-md overflow-hidden bg-black/40">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center gap-1 mt-3">
              <span className="inline-block w-10 h-1 rounded bg-yellow-500" />
              <span className="inline-block w-1 h-1 rounded bg-gray-500" />
              <span className="inline-block w-1 h-1 rounded bg-gray-500" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 mt-6">
        <div className="mx-auto w-full max-w-[344px]">
          <h1 className="text-white text-2xl font-bold leading-snug">
            {product.title}
          </h1>
        </div>
      </section>

      <section className="px-4 mt-4">
        <div className="mx-auto w-full max-w-[344px]">
          <h3 className="text-[#9F9F9F] text-sm font-semibold">Description</h3>
          <p className="text-[#9F9F9F] text-sm mt-2">
            {product.fullDescription}
          </p>
        </div>
      </section>

      <section className="px-4 mt-6">
        <div className="mx-auto w-full max-w-[344px]">
          <h3 className="text-white text-sm font-semibold">Shipping Details</h3>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-white">
              <Image
                src="/Image/Discount.svg"
                alt="discount"
                width={18}
                height={18}
              />{" "}
              {product.discount}
            </div>
            <div className="flex items-center gap-2 text-white">
              <Image
                src="/Image/Box.svg"
                alt="package"
                width={18}
                height={18}
              />{" "}
              {product.shipping.package}
            </div>
            <div className="flex items-center gap-2 text-white">
              <Image
                src="/Image/Calendar.svg"
                alt="delivery"
                width={18}
                height={18}
              />{" "}
              {product.shipping.delivery}
            </div>
            <div className="flex items-center gap-2 text-white">
              <Image
                src="/Image/Truck.svg"
                alt="carrier"
                width={18}
                height={18}
              />{" "}
              {product.shipping.carrier}
            </div>
          </div>
          <button className="mt-6 w-full bg-[#FFC107] text-black font-bold py-3 rounded-lg">
            Buy Now
          </button>
        </div>
      </section>

      <section className="px-4 mt-8">
        <div className="mx-auto w-full max-w-[344px]">
          <h3 className="text-white text-sm font-semibold">Product Ratings</h3>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-yellow-400 font-semibold">
              {product.ratings.overall}
            </span>
            <div className="flex-1 bg-gray-700 h-2 rounded-full overflow-hidden">
              <div
                className="bg-yellow-400 h-2"
                style={{ width: `${(product.ratings.overall / 5) * 100}%` }}
              />
            </div>
            <span className="text-[#9F9F9F] text-xs">100+ Buyers</span>
          </div>
          <div className="mt-4 flex items-start gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden">
              <Image
                src="/Image/animoji.svg"
                alt="user"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-white font-semibold">Mike Banning</p>
                <span className="text-[#9F9F9F] text-xs">04 Sept, 2025</span>
              </div>
              <div className="mt-1">
                <Stars value={5} />
              </div>
              <p className="text-[#9F9F9F] text-sm mt-2">
                Reviews Lorem ipsum dolor sit amet. Est perspiciatis sint in
                aperiam sint et doloribus iure?
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <button className="text-white text-sm px-3 py-2 rounded-md bg-transparent">
              Previous
            </button>
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                onClick={() => setCurrentReviewPage(p)}
                className={`px-3 py-2 rounded-md text-sm ${currentReviewPage === p ? "bg-[#CCCCCC] text-white" : "text-gray-300 border border-transparent"}`}
              >
                {p}
              </button>
            ))}
            <span className="text-gray-400 px-1">...</span>
            <button className="text-gray-300 text-sm px-3 py-2 rounded-md">
              6
            </button>
            <button className="text-white text-sm px-3 py-2 rounded-md bg-transparent">
              Next
            </button>
          </div>
        </div>
      </section>

      <section className="px-4 mt-10">
        <div className="mx-auto w-full max-w-[344px]">
          <h2 className="text-white text-2xl font-bold mb-4">
            You Might Also Like
          </h2>
          <ProductGrid
            products={likeProducts}
            columns={1}
            layout="full-width"
          />
        </div>
      </section>
    </main>
  );
};

export default ElectronicsProductDetailsMobile;
