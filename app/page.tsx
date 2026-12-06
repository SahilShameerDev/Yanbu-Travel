import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import StatsBanner from "./components/StatsBanner";
import Services from "./components/Services";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <NavBar />
      <Hero />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          backgroundColor: "#f8fafc",
        }}
      >
        <StatsBanner />
        <Services />
        <About />
        <Testimonials />
        <Footer />
      </div>
    </main>
  );
}
