"use client";

import { Navigation, Footer } from "@/components";
import ElectronicsProductDetails from "@/components/ElectronicsProductDetails";

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  return (
    <>
      <Navigation />
      <ElectronicsProductDetails productId={params.id} />
      <Footer />
    </>
  );
}
