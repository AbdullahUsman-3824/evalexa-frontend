import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import PublicDiscovery from "@/components/landing/PublicDiscovery";
import LandingSections from "@/components/landing/loading/LandingSections";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <PublicDiscovery />
      <LandingSections />
    </main>
  );
}
