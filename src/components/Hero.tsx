"use client";

import HeroMobile from "./HeroMobile";
import HeroDesktop from "./HeroDesktop";

const Hero = () => {
  return (
    <div id="home" className="bg-black">
      <div className="block xl:hidden">
        <HeroMobile />
      </div>
      <div className="hidden xl:block">
          <HeroDesktop />
        </div>
    </div>
  );
};

export default Hero;
