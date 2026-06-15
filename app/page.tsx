import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Results from "@/components/Results";
import Testimonials from "@/components/Testimonials";
import WhyChoose from "@/components/WhyChoose";
import Booking from "@/components/Booking";
import Instagram from "@/components/Instagram";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Results />
        <Testimonials />
        <WhyChoose />
        <Booking />
        <Instagram />
      </main>
      <Footer />
    </>
  );
}
