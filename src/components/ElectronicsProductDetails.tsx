"use client";

import ElectronicsProductDetailsMobile from "./ElectronicsProductDetailsMobile";
import ElectronicsProductDetailsDesktop from "./ElectronicsProductDetailsDesktop";

const ElectronicsProductDetails = ({ productId }: { productId: string }) => {
  return (
    <div className="bg-black">
      <div className="block xl:hidden">
        <ElectronicsProductDetailsMobile productId={productId} />
      </div>
      <div className="hidden xl:block">
        <ElectronicsProductDetailsDesktop productId={productId} />
      </div>
    </div>
  );
};

export default ElectronicsProductDetails;
