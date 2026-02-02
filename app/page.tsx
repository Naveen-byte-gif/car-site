import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Cars from "./components/Cars/Cars";
import Driver from "./components/Driver/Driver";
import Routes from "./components/Routes/Routes";
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Cars />
      <Driver />
      <Routes />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </main>
  );
}
