import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import LandingPage from './pages/LandingPage';
import './styles/globals.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  useEffect(() => {
    // Preload critical images
    const preloadImages = [
      '/backgrounds/minecraft_background.png',
      '/backgrounds/gta_background.png',
      '/backgrounds/roblox_background.png',
      '/backgrounds/space_background.png',
      '/characters/steve.png',
      '/characters/michael.png',
      '/characters/roblox_character.png',
      '/characters/future_character.png'
    ];

    const imagePromises = preloadImages.map(src => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(null);
        img.onerror = () => {
          console.warn(`Failed to preload image: ${src}`);
          resolve(null); // Continue even if image fails to load
        };
        img.src = src;
      });
    });

    // Preload background video
    const preloadVideo = () => {
      return new Promise((resolve) => {
        const video = document.createElement('video');
        video.onloadeddata = () => {
          console.log('Background video preloaded');
          resolve(null);
        };
        video.onerror = () => {
          console.warn('Failed to preload background video');
          resolve(null); // Continue even if video fails to load
        };
        video.src = '/backgrounds/bg_vid1.mp4';
        video.load();
      });
    };

    Promise.all([...imagePromises, preloadVideo()]).then(() => {
      console.log('All assets preloaded');
    });
  }, []);

  return (
    <Router>
      <div className="App min-h-screen bg-black text-white">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <LoadingScreen key="loading" onLoadComplete={handleLoadComplete} />
          ) : (
            <div key="main">
              <Navbar />
              <main>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;