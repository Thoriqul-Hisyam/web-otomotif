import Hero from "./components/Hero";
import SpecsBento from "./components/SpecsBento";
import GalleryScroll from "./components/GalleryScroll";
import FooterCTA from "./components/FooterCTA";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-[#030303]">
      <Hero />
      <SpecsBento />
      <GalleryScroll />
      <FooterCTA />
    </main>
  );
}
