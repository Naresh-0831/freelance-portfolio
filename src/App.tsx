import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import About from "./components/About"; 
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Pricing from "./pages/Pricing";
import RequestQuote from "./pages/RequestQuote";

import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { applyRouteSeo } from "./utils/seo";
import "./styles/global.css";

function App() {
  const path = window.location.pathname;
  const isLegalPage =
    path === "/terms-and-conditions" || path === "/privacy-policy";

  useSmoothScroll(!isLegalPage);

  useEffect(() => {
    applyRouteSeo(path);
  }, [path]);

  if (path === "/terms-and-conditions") {
    return <TermsAndConditions />;
  }

  if (path === "/privacy-policy") {
    return <PrivacyPolicy />;
  }

  if (path === "/pricing") {
    return (
      <>
        <Navbar />
        <Pricing />
        <Footer />
      </>
    );
  }

  if (path === "/request-a-quote") {
    return (
      <>
        <Navbar />
        <RequestQuote />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <Projects />
        <About />
        <Process />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;