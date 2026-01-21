"use client";

import Image from "next/image";
import { useState } from "react";
import { ProductGrid, Pagination, Recommendations } from "@/components";
import { Search } from "lucide-react";

const ElectronicsMobile = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(9);

  const handlePageChange = (page: number) => setCurrentPage(page);

  const products = [
    {
      id: "1",
      title: "DC12V Encoder Motor",
      description: "Sit deleniti consequuntur quo eius aliquid quo eaque",
      image: "/Image/encoder.svg",
      price: "$59.99KD",
      rating: 4.8,
      reviewCount: 1800,
    },
    {
      id: "2",
      title: "DC12V Encoder Motor",
      description: "Sit deleniti consequuntur quo eius aliquid quo eaque",
      image: "/Image/encoder.svg",
      price: "$59.99KD",
      rating: 4.8,
      reviewCount: 1800,
    },
    {
      id: "3",
      title: "Arduino Uno R3",
      description: "Sit deleniti consequuntur quo eius aliquid quo eaque",
      image: "/Image/encoder.svg",
      price: "$29.99KD",
      rating: 4.9,
      reviewCount: 2500,
    },
  ];

  const recommendations = [
    {
      id: "rec1",
      title: "Joystick Module",
      description: "Sit deleniti consequuntur quo eius aliquid quo eaque",
      image: "/Image/joystick.svg",
      price: "$19.99KD",
      rating: 4.8,
      reviewCount: 1800,
      tag: "Kits",
      tagColor: "#FF6B35",
    },
    {
      id: "rec2",
      title: "Joystick Module",
      description: "Sit deleniti consequuntur quo eius aliquid quo eaque",
      image: "/Image/joystick.svg",
      price: "$19.99KD",
      rating: 4.8,
      reviewCount: 1800,
      tag: "Sensors",
      tagColor: "#FF6B35",
    },
  ];

  return (
    <main className="min-h-screen bg-black pt-10 pb-10">
      {/* Banner */}
      <section className="px-4">
        <div className="mx-auto w-full max-w-[344px]">
          <Image
            src="/image/Vector7.svg"
            alt="electronics"
            width={960}
            height={320}
            className="w-full h-auto rounded-md"
          />
        </div>
      </section>

      {/* Heading + Search */}
      <section className="px-4 mt-4">
        <div className="mx-auto w-full max-w-[344px] flex flex-col items-center">
          <h1 className="text-white text-2xl font-bold text-center">
            Get All Accessories
          </h1>
          <div className="mt-3 w-full max-w-[344px] mx-auto flex items-center border border-[#5e5b5b4d] rounded-full px-3 py-2">
            <Search className="text-[#9F9F9F] w-4 h-4" />
            <input
              type="text"
              placeholder="Search Products"
              className="bg-transparent text-white placeholder-[#9F9F9F] outline-none px-3 flex-1"
            />
            <button className="bg-[#FDFDFD] text-black px-4 py-1 rounded-full font-bold">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Products list (single column) */}
      <section className="px-4 mt-6">
        <div className="mx-auto w-full flex justify-center ">
          <ProductGrid products={products} columns={1} layout="full-width" />
        </div>
      </section>

      {/* Pagination */}
      <section className="px-4 mt-4">
        <div className="mx-auto w-full flex justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </section>

      {/* Recommendations */}
      <section className="px-4 mt-10">
        <div className="mx-auto w-full flex justify-center">
          <Recommendations products={recommendations} />
        </div>
      </section>

      {/* Second Pagination */}
      <section className="px-4 mt-4">
        <div className="mx-auto w-full flex justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </section>

      {/* Newsletter (white section with illustration) */}
      <section className="px-4 mt-8">
        <div className="mx-auto w-full bg-white rounded-md px-0 py-4 relative overflow-hidden">
          <div className="px-4">
            <h2 className="text-[#121212] text-xl font-bold">
              Never Miss Any Of Our New Stuff
            </h2>
            <p className="text-[#121212] text-sm mt-2">
              Lorem ipsum dolor sit amet. Ad molestiae adipisci ut velit
              corrupti et unde magnam.
            </p>
            <div className="relative mt-4">
              <input
                type="email"
                placeholder="Enter Your Email"
                className="w-full px-4 py-3 pr-28 rounded-md border border-[#D9D9D9] text-[#121212] placeholder-gray-500"
              />
              <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#121212] text-white px-4 py-2 rounded-md text-sm font-semibold">
                Subscribe
              </button>
            </div>
          </div>
          <div className="">
            <Image
              src="/Image/freepikss.svg"
              alt="Newsletter"
              width={800}
              height={240}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default ElectronicsMobile;
