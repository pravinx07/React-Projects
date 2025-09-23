import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(heroRef.current, 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
  }, []);

  return (
    <section ref={heroRef} style={{ padding: '100px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem' }}>Welcome to My Portfolio</h1>
      <p style={{ fontSize: '1.2rem' }}>Scroll to explore more</p>
    </section>
  );
};

export default HeroSection;
