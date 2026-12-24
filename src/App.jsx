import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ChatBox from './components/ChatBox';
import CookieNotice from './components/CookieNotice';
import Footer from './components/Footer';
import InfoModal from './components/InfoModal';
import MobileActionBar from './components/MobileActionBar';
import Navbar from './components/Navbar';
import ScrollToHash from './components/ScrollToHash';
import UiProvider from './context/UiProvider';
import Disclaimer from './pages/Disclaimer';
import Faqs from './pages/Faqs';
import Home from './pages/Home';
import PhotoGallery from './pages/PhotoGallery';
import Privacy from './pages/Privacy';
import VideoGallery from './pages/VideoGallery';

export default function App() {
  return (
    <UiProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <ScrollToHash />
            <Navbar />
            <main>
              {/* When adding a route, also add it to ROUTES in vite.config.js */}
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/photogallery" element={<PhotoGallery />} />
                <Route path="/videogallery" element={<VideoGallery />} />
                <Route path="/faqs" element={<Faqs />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/disclaimer" element={<Disclaimer />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
            <CookieNotice />
            <InfoModal />
            <ChatBox />
            <MobileActionBar />
          </BrowserRouter>
        </MotionConfig>
      </LazyMotion>
    </UiProvider>
  );
}
