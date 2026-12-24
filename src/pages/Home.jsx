import Header from '../components/Header';
import Events from '../components/Events';
import About from '../components/About';
import Gallery from '../components/Gallery';
import GalleryInstagram from '../components/GalleryInstagram';
import Features from '../components/Features';
import Testimonial from '../components/Testimonial';
import FindUs from '../components/FindUs';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <Header />
      <Events />
      <About />
      <Features />
      <Gallery />
      <Testimonial />
      <FindUs />
      <Contact />
      {/* Kept last: the feed loads late and would push the sections below it down */}
      <GalleryInstagram />
    </>
  );
}
