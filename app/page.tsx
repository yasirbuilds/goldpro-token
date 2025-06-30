import FeatureSection from "./components/sections/FeatureSection";
import GetSection from "./components/sections/GetSection";
import HeroSection from "./components/sections/HeroSection";
import SpendSection from "./components/sections/SpendSection";
import UseSection from "./components/sections/UseSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeatureSection />
      <UseSection />
      <SpendSection />
      <GetSection />
    </div>
  );
}
