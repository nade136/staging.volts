"use client";

import { CategorySidebar, ProductGrid, Pagination, Recommendations } from "@/components";
import { Search } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const ElectronicsDesktop = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(9);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const mockProducts = [
    { id: "3", title: "DC12V Encoder Motor", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/encoder.svg", price: "$59.99KD", rating: 4.8, reviewCount: 1800 },
    { id: "4", title: "Arduino Uno R3", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/encoder.svg", price: "$29.99KD", rating: 4.9, reviewCount: 2500 },
    { id: "5", title: "Raspberry Pi 4", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/encoder.svg", price: "$79.99KD", rating: 4.7, reviewCount: 3200 },
    { id: "6", title: "ESP32 Development Board", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/encoder.svg", price: "$19.99KD", rating: 4.6, reviewCount: 1800 },
    { id: "7", title: "Ultrasonic Sensor HC-SR04", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/encoder.svg", price: "$8.99KD", rating: 4.5, reviewCount: 1200 },
    { id: "8", title: "Servo Motor SG90", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/encoder.svg", price: "$12.99KD", rating: 4.4, reviewCount: 900 },
    { id: "9", title: "LED Strip WS2812B", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/encoder.svg", price: "$15.99KD", rating: 4.8, reviewCount: 1500 },
    { id: "10", title: "Breadboard 830 Points", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/encoder.svg", price: "$6.99KD", rating: 4.3, reviewCount: 800 },
    { id: "11", title: "Jumper Wires Set", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/encoder.svg", price: "$4.99KD", rating: 4.2, reviewCount: 600 },
  ];

  const recommendationsData = [
    { id: "rec1", title: "Joystick Module", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/joystick.svg", price: "$19.99KD", rating: 4.8, reviewCount: 1800, tag: "Kits", tagColor: "#FF6B35" },
    { id: "rec2", title: "Joystick Module", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/joystick.svg", price: "$19.99KD", rating: 4.8, reviewCount: 1800, tag: "Sensors", tagColor: "#FF6B35" },
    { id: "rec3", title: "Joystick Module", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/joystick.svg", price: "$19.99KD", rating: 4.8, reviewCount: 1800, tag: "Modules", tagColor: "#FF6B35" },
  ];

  return (
    <main className="min-h-screen bg-black pt-10">
      <section className="py-20 relative">
        <div className="w-full mx-auto relative">
          <Image src="/image/Vector7.svg" alt="electronics" width={1000} height={1000} className="w-full h-full object-cover" />
        </div>
        <div className="w-[1131px] h-[80px] top-[369px] mx-auto left-[124px] absolute  z-10">
          <div className="flex gap-20 items-center mt-8 ml-10">
            <div>
              <h1 className="text-white text-3xl font-bold ">Get All Accessories </h1>
            </div>
            <div className="flex items-center border border-[#5e5b5bce] rounded-full px-4 py-1">
              <span className="text-gray-400 mr-2"><Search /></span>
              <input type="text" placeholder="Search Products" className="bg-transparent text-white placeholder-[#9F9F9F] outline-none px-4 py-3 w-72" />
              <button className="bg-[#FDFDFD] text-black px-8 py-2 rounded-full ml-1 font-bold transform translate-x-3">Search</button>
            </div>
            <div className="flex items-center gap-8 ml-4">
              <div className="flex flex-col items-center">
                <Image src="/image/elements.svg" alt="python" width={30} height={30} className="" />
                <span className="text-[#9F9F9F] text-[8px] mt-1">Elements</span>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/image/animoji.svg" alt="electronics" width={30} height={30} className="" />
                <span className="text-[#9F9F9F] text-[8px] mt-1">Animoji</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-28">
            <CategorySidebar />
            <ProductGrid leftProducts={[
              { id: "1", title: "DC12V Encoder Motor", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/encoder.svg", price: "$59.99KD", rating: 4.8, reviewCount: 1800 },
              { id: "2", title: "DC12V Encoder Motor", description: "Sit deleniti consequuntur quo eius aliquid quo eaque", image: "/Image/encoder.svg", price: "$59.99KD", rating: 4.8, reviewCount: 1800 },
            ]} />
          </div>
        </div>
      </section>

      <section className="py-10 px-20">
        <div className="max-w-7xl mx-auto">
          <ProductGrid products={mockProducts} columns={3} layout="full-width" />
        </div>
      </section>

      <section className="py-6">
        <div className="max-w-7xl mx-auto px-20">
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        </div>
      </section>

      <section className="py-10 px-20">
        <div className="max-w-7xl mx-auto">
          <Recommendations products={recommendationsData} />
        </div>
      </section>

      <section className="py-6">
        <div className="max-w-7xl mx-auto px-20">
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        </div>
      </section>

      <section className="py-20 px-20 bg-[#FDFDFD]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-12">
            <div className="flex-1">
              <h2 className="text-[#121212] text-3xl font-bold mb-4">Never Miss Any Of Our New Stuff</h2>
              <p className="text-black text-lg mb-8">Lorem ipsum dolor sit amet. Ad molestiae <br /> adipisci ut velit corrupti et unde <br /> magnam.Quo saepe enim et aliquid <br /> consectetur ab optio voluptas. </p>
              <div className="relative">
                <input type="email" placeholder="Enter your email" className="w-96 px-4 py-5 pr-28 rounded-lg bg-[] text-white placeholder-gray-400 border border-gray-700 focus:border-blue-500 focus:outline-none" />
                <button className="absolute right-[230px] w-32 top-1/2 transform -translate-y-1/2 bg-[#000] text-white px-4 py-5 rounded-md hover:bg-blue-700 transition-colors font-semibold text-sm">Subscribe</button>
              </div>
            </div>
            <div className="flex-1">
              <Image src="/Image/freepikss.svg" alt="Electronics illustration" width={600} height={400} className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ElectronicsDesktop;
