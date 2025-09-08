"use client";

const Navigation = () => {
  return (
    <nav className="bg-black border-b border-[#9F9F9F] fixed top-0 left-0 right-0 z-50">
      <div className="max-w-[1230px] mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="text-white font-bold text-xl">Volts Technologies</div>
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#courses"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Courses
            </a>
            <a
              href="#electronics"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Electronics
            </a>
            <a
              href="#services"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Services
            </a>
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

