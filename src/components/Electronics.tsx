"use client";

import ElectronicsMobile from "./ElectronicsMobile";
import ElectronicsDesktop from "./ElectronicsDesktop";

const Electronics = () => {
  return (
    <div className="bg-black">
      <div className="block xl:hidden">
        <ElectronicsMobile />
      </div>
      <div className="hidden xl:block">
        <ElectronicsDesktop />
      </div>
    </div>
  );
};

export default Electronics;
