import React, { useState, useEffect } from "react";
import "./Slideshow.css";

const images = [
  "/images/Slideshow1.png",
  "/images/Slideshow2.png",
  "/images/Slideshow3.png",
];

function Slideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000); // change every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slideshow">
      <img src={images[current]} alt="Slideshow" className="slide-image" />
    </div>
  );
}

export default Slideshow;
