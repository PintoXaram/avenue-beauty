import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Studio from "@/components/Studio";
import HorizontalGallery from "@/components/HorizontalGallery";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import About from "@/components/About";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import GrainOverlay from "@/components/GrainOverlay";
import MobileBookingCTA from "@/components/MobileBookingCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-avenue-black">
      <CustomCursor />
      <GrainOverlay />
      <Navigation />
      <Hero />
      <Marquee
        items={[
          "Уход за лицом",
          "Наращивание ресниц",
          "Маникюр",
          "Педикюр",
          "Брови",
          "Макияж",
          "Загар",
          "Люксовый опыт",
        ]}
        speed={35}
      />
      <Services />
      <Pricing />
      <Marquee
        items={[
          "Точность",
          "Мастерство",
          "Преображение",
          "Элегантность",
          "Роскошь",
          "Архитектура",
          "Красота",
          "Ритуал",
        ]}
        speed={40}
      />
      <Studio />
      <HorizontalGallery />
      <Testimonials />
      <Booking />
      <About />
      <Footer />
      <MobileBookingCTA />
    </main>
  );
}
