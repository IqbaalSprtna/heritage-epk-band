import Hero from "@/components/Hero";
import Biography from "@/components/Biography";
import Discography from "@/components/Discography";
import VideoSection from "@/components/VideoSection";
import Reviews from "@/components/Reviews";
import PressKit from "@/components/PressKit";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Hero />
      <Biography />
      <Reviews />
      <VideoSection />
      <Discography />
      <PressKit />
    </main>
  );
}
