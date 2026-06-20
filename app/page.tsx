import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import About from "../components/About";
import VisionMission from "@/components/VisionMission";
import Programs from "../components/Programs";
import Donate from "../components/Donate";
import Footer from "../components/Footer";
import Volunteer from "../components/Volunteer";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import WhatsappButton from "../components/WhatsappButton";
import ImpactGoals from "../components/ImpactGoals";
import Newsletter from "../components/Newsletter";
export default function Home() {
  return (
    <>
     <Navbar />
<Hero />
<Stats />
<About />
<VisionMission/>
<Programs />
<Gallery />
<Testimonials />
<ImpactGoals />
<Volunteer />
<Donate />
<Footer />
<WhatsappButton />
<Newsletter/>
    </>
  );
}