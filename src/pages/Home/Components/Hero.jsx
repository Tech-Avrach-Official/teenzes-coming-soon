import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import HeroBgImg from "@/assets/hero-bg.png"
import ComingSoonImg from "@/assets/coming-soon.png"
import HeroTShirtImg from "@/assets/hero-tshirt.png"

export default function HeroSection() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const rightImageRef = useRef(null);
  
  const texts = [
    'Customize Your Style',
    'Design It Yourself',
    'Wear Your Idea',
    'Print On Demand'
  ];

  useEffect(() => {
    const currentFullText = texts[currentTextIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentFullText.length) {
          setDisplayText(currentFullText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentTextIndex]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Comic+Neue:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&display=swap');
        
        .typing-text {
          font-family: 'Comic Neue', cursive;
          font-weight: 700;
          color: white;
          text-shadow: 
            -4px -4px 0 #8B4513,
            4px -4px 0 #8B4513,
            -4px 4px 0 #8B4513,
            4px 4px 0 #8B4513,
            -6px 0 0 #8B4513,
            6px 0 0 #8B4513,
            0 -6px 0 #8B4513,
            0 6px 0 #8B4513;
        }

        @media (min-width: 1024px) {
          .typing-text {
            font-size: 6rem;
          }
        }

        @media (min-width: 768px) and (max-width: 1023px) {
          .typing-text {
            font-size: 3.5rem;
            text-shadow: 
              -3px -3px 0 #8B4513,
              3px -3px 0 #8B4513,
              -3px 3px 0 #8B4513,
              3px 3px 0 #8B4513,
              -4px 0 0 #8B4513,
              4px 0 0 #8B4513,
              0 -4px 0 #8B4513,
              0 4px 0 #8B4513;
          }
        }

        @media (max-width: 767px) {
          .typing-text {
            font-size: 2rem;
            text-shadow: 
              -2px -2px 0 #8B4513,
              2px -2px 0 #8B4513,
              -2px 2px 0 #8B4513,
              2px 2px 0 #8B4513,
              -3px 0 0 #8B4513,
              3px 0 0 #8B4513,
              0 -3px 0 #8B4513,
              0 3px 0 #8B4513;
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }
        
        .pulse-animation {
          animation: pulse 2s ease-in-out infinite;
        }
      `}</style>
      
      <div className="relative w-full h-screen overflow-hidden">
        <img 
          src={HeroBgImg}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="absolute top-4 left-4 md:top-8 md:left-8 z-20">
          <img 
            src="/logo.png" 
            alt="Logo"
            className="h-16 md:h-24 lg:h-32"
          />
        </div>
        
        <div className="absolute inset-0 flex flex-col lg:flex-row items-center justify-between p-4 md:p-8 lg:p-16 gap-4 lg:gap-0">
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start space-y-4 md:space-y-6 lg:space-y-4 mt-20 lg:mt-0">
            <div className="typing-text min-h-[4rem] md:min-h-[5rem] lg:min-h-[7rem] text-center lg:text-left">
              {displayText} 
              <span className="animate-pulse">|</span>
            </div>
            
            <img 
              src={ComingSoonImg}
              alt="Feature Icon"
              className="pulse-animation w-32 md:w-40 lg:w-1/2 h-auto"
            />
          </div>
          
          <div className="w-full lg:w-1/2 flex items-center justify-center relative h-[300px] md:h-[450px] lg:h-[600px]">
            <img 
              ref={rightImageRef}
              src={HeroTShirtImg}
              alt="Product"
              className="h-[350px] md:h-[500px] lg:h-[700px] object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </>
  );
}