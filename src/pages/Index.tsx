import { useState, useEffect } from "react";
import Preloader from "@/components/Preloader";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Features from "@/components/Features";
import Contact from "@/components/Contact";
import FloatingBookButton from "@/components/FloatingBookButton";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Prevent scroll during loading
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isLoading]);

  return (
    <>
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      
      <div className="min-h-screen">
        <Navigation />
        <FloatingBookButton />
        
        <main>
          <div id="home">
            <Hero />
          </div>
          
          <div id="about">
            <About />
          </div>
          
          <div id="menu">
            <Menu />
          </div>
          
          <div id="gallery">
            <Gallery />
          </div>
          
          <div id="features">
            <Features />
          </div>
          
          <div id="contact">
            <Contact />
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-lg mb-2">© 2024 BrewVerse Café. All rights reserved.</p>
            <p className="text-primary-foreground/70">
              Crafted with passion, served with love ☕
            </p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Index;
