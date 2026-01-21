import Image from "next/image";

const FooterMobile = () => {
  return (
    <footer className="bg-black border-t border-[#9F9F9F] py-10">
      <div className="max-w-[1230px] mx-auto px-4">
        <div className="flex flex-col items-start">
          <Image src="/Image/VoltsLogo.svg" alt="logo" width={80} height={80} />

          <div className="mt-5 w-full">
            <p className="text-[#CCCCCC] text-sm">
              We can send you newsletters of engineering trends, every week.
              No spam!
            </p>
            <div className="relative mt-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 pr-28 rounded-lg bg-white text-black placeholder-gray-500 border border-gray-700 focus:border-blue-500 focus:outline-none"
              />
              <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors font-semibold text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl text-[#CCCCCC]">Quick Links</h2>
            <ul className="mt-2 text-white text-sm space-y-2">
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl text-[#CCCCCC]">Social</h2>
            <ul className="mt-2 text-white text-sm space-y-2">
              <li>LinkedIn</li>
              <li>Twitter</li>
              <li>Instagram</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterMobile;
