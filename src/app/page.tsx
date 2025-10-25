import { HomeBackground } from "@/components/HomeBackground";
import { HomeContent } from "@/components/HomeContent";
import { PackagesContent } from "@/components/PackagesContent";
import { SocialContent } from "@/components/SocialContent";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <HomeBackground />
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-24">
        <HomeContent />
        <PackagesContent />
        <SocialContent />
      </div>
    </div>
  );
}
