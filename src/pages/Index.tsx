import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import NeurodiveritySection from "@/components/NeurodiveritySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <NeurodiveritySection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
