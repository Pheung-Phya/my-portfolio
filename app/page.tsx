import Image from "next/image";
import WaveHeader from "./components/WaveHeader";
import ContactFooter from "./components/ContactFooter";
import HeroSection from "./components/HeroSection";

export default function Home() {
  return (
    <div >
      <WaveHeader />
      <HeroSection />
      <ContactFooter />
    </div>
  );
}
