import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Contents from "@/components/Contents";
import Gallery from "@/components/Gallery";
import Partners from "@/components/Partners";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-6">
        <Hero />
        <Features />
        <Contents />
        <Gallery />
        <Partners />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
