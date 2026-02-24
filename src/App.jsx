import "./styles/global.css";
import { content } from "./data/content";

import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import Testimonials from "./components/Testimonials/Testimonials";
import CTA from "./components/CTA/CTA";

function App() {
  return (
    <>
      <Hero data={content} />
      <Services services={content.services} />
      <Testimonials testimonials={content.testimonials} />
      <CTA whatsapp={content.whatsapp} />
    </>
  );
}

export default App;