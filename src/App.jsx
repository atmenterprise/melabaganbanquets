import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ChatBox from './components/ChatBox';
import Footer from './components/Footer';
import InfoModal from './components/InfoModal';
import Navbar from './components/Navbar';
import ScrollToHash from './components/ScrollToHash';
import UiProvider from './context/UiProvider';
import Home from './pages/Home';
import PhotoGallery from './pages/PhotoGallery';
import VideoGallery from './pages/VideoGallery';

export default function App() {
  return (
    <UiProvider>
      <BrowserRouter>
        <ScrollToHash />
        <Navbar />
        {/* When adding a route, also add it to ROUTES in vite.config.js */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/photogallery" element={<PhotoGallery />} />
          <Route path="/videogallery" element={<VideoGallery />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
        <InfoModal />
        <ChatBox />
      </BrowserRouter>
    </UiProvider>
  );
}
