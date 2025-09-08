import { Hero } from "@/components";
import { Navigation } from "@/components";

export default function Home() {
  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-gray-900">
        <Hero />

        {/* <Footer /> */}
      </main>
    </>
  );
}
