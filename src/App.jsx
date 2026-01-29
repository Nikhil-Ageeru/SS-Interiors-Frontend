import { Route, Routes, useLocation } from 'react-router-dom'
import { Toaster } from "react-hot-toast";
import { useEffect } from 'react';

import Home from "./pages/Home/Home"
import About from "./pages/About/About"
import Services from './pages/Services/Services';
import Projects from "./pages/Projects/Projects"
import Blog from './pages/Blogs/Blog';
import Contact from "./pages/Contact/Contact"

import Architecture from './pages/Services/Architecture';
import InteriorWork from './pages/Services/InteriorWork';
import RetailDesigns from './pages/Services/RetailDesigns';
import Layouts from './pages/Services/Layouts';
import InteriorDesign from './pages/Services/InteriorDesign';
import DecorationArt from './pages/Services/DecorationArt';

import Header from './components/Header'
import Footer from './components/Footer'


function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);


  return (
    <>
      <div className="page ttm-bgcolor-grey">
        <Header />

        <Toaster position="top-center" reverseOrder={false} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          {/* Services pages Start */}
          <Route path="/services/architecture" element={<Architecture />} />
          <Route path="/services/interior-work" element={<InteriorWork />} />
          <Route path="/services/retail-designs" element={<RetailDesigns />} />
          <Route path="/services/layouts" element={<Layouts />} />
          <Route path="/services/interior-design" element={<InteriorDesign />} />
          <Route path="/services/decoration-art" element={<DecorationArt />} />
          {/* Services pages End */}

        </Routes>
        <Footer />
      </div>

    </>
  )
}

export default App;