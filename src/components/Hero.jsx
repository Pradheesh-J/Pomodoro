import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Home.css';

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    {
      id: 1,
      src: '/path/to/image1.jpg',
      alt: 'Feature 1'
    },
    {
      id: 2,
      src: '/path/to/image2.jpg',
      alt: 'Feature 2'
    },
    {
      id: 3,
      src: '/path/to/image3.jpg',
      alt: 'Feature 3'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider-container">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="slider-image-container"
        >
          <img
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
            className="slider-image"
          />
        </motion.div>
      </AnimatePresence>

      <div className="slider-indicators">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`indicator ${index === currentIndex ? 'active' : ''}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Pomodoro</div>
      <div className="nav-links">
        <a href="/login" className="nav-link">Login</a>
        <a href="/register" className="nav-link">Register</a>
      </div>
    </nav>
  );
};

const Home = () => {
  return (
    <div className="home-container">
      <Navbar />
      <main className="main-content">
        <ImageSlider />
      </main>
    </div>
  );
};

export default Home;