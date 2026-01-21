import Image from "next/image";

const FooterDesktop = () => {
  return (
    <footer className="bg-black border-t  border-[#9F9F9F] py-12">
      <div className="flex justify-between max-w-[1230px] mx-auto px-8 py-4 items-center">
        <div className="flex flex-col ">
          <Image
            src="/Image/VoltsLogo.svg"
            alt="logo"
            width={100}
            height={100}
          />

          <div>
            <p className="mt-4">
              We can send you newsletters of <br /> engineering trends, every
              week. <br /> No spam!
            </p>
            <div className="relative mt-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-67 px-4 py-5 pr-28 rounded-lg bg-[#fff] text-white placeholder-gray-400 border border-gray-700 focus:border-blue-500 focus:outline-none"
              />
              <button className="absolute left-[205px] top-1/2 transform -translate-y-1/2 bg-[#000] text-white px-4 py-5 rounded-md hover:bg-gray-800 transition-colors font-semibold text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="flex gap-10 items-start -mt-8">
          <div className="flex flex-col h-full">
            <h1 className="text-3xl text-[#CCCCCC]">Quick Links</h1>
            <ul className="mt-3">
              <li className="py-3">About</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="flex flex-col h-full">
            <h1 className="text-3xl text-[#CCCCCC]">Social</h1>
            <ul className="mt-3">
              <li className="py-3">LinkedIn</li>
              <li>Twitter</li>
              <li className="py-3">Instagram</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterDesktop;
