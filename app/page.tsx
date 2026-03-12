import Hero from "@/components/Hero";
import ScrollVelocitySection from "@/components/ScrollVelocitySection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import FeaturedWork from "@/components/FeaturedWork";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProcessSection from "@/components/ProcessSection";
import ServiceArea from "@/components/ServiceArea";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <ScrollVelocitySection />
      <AboutSection />
      <ServicesSection />
      <FeaturedWork />
      <WhyChooseUs />
      <ProcessSection />
      <ServiceArea />
      <ContactSection />
      <Footer />
    </main>
  );
}
