import Image from "next/image";
import WaveHeader from "./components/WaveHeader";
import ContactFooter from "./components/ContactFooter";
import HeroSection from "./components/HeroSection";
import { dataService } from "../services/dataService";

export default async function Home() {
  const data = await dataService.getPortfolioData();

  return (
    <div>
      <WaveHeader particles={data.headerParticles} navLinks={data.navLinks} />
      <HeroSection 
        skills={data.skills} 
        particles={data.heroParticles} 
        techBadges={data.techBadges} 
        projects={data.projects} 
      />
      <ContactFooter 
        particles={data.footerParticles} 
        socials={data.socials} 
        infoItems={data.infoItems} 
      />
    </div>
  );
}
