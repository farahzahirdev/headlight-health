import BookSection from "@/components/BookSection";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Insurance from "@/components/Insurance";
import MobileCta from "@/components/MobileCta";
import PageMotion from "@/components/PageMotion";
import Qualify from "@/components/Qualify";
import Testimonial from "@/components/Testimonial";
import Treatments from "@/components/Treatments";
import TrustBar from "@/components/TrustBar";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <PageMotion />
      <Header />
      <main id="main">
        <Hero />
        <TrustBar />
        <Qualify />
        <Treatments />
        <Insurance />
        <HowItWorks />
        <Testimonial />
        <Faq />
        <BookSection />
        <FinalCta />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
