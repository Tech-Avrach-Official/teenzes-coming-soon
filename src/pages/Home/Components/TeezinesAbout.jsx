import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TeezinesAbout() {
  const cloudRefs = useRef([]);
  const boomRef = useRef(null);
  const starsRef = useRef([]);
  const contentRef = useRef(null);

  useEffect(() => {
    // Floating clouds animation
    cloudRefs.current.forEach((cloud, i) => {
      gsap.to(cloud, {
        x: i % 2 === 0 ? 30 : -30,
        y: i % 2 === 0 ? -20 : 20,
        duration: 3 + i,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });

    // Rotating stars
    starsRef.current.forEach((star, i) => {
      gsap.to(star, {
        rotation: 360,
        duration: 2 + i * 0.5,
        repeat: -1,
        ease: "none"
      });
    });

    // Boom pulse
    gsap.to(boomRef.current, {
      scale: 1.1,
      duration: 0.5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });

    // Content fade in on scroll
    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%"
        }
      }
    );
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Comic+Neue:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&display=swap');
        
        .comic-font {
          font-family: 'Comic Neue', cursive;
        }

        .comic-bg {
          background: linear-gradient(135deg, #60d5f2 0%, #4fb8e8 50%, #60d5f2 100%);
          position: relative;
        }

        .dots-pattern {
          background-image: radial-gradient(circle, rgba(255, 255, 255, 0.3) 2px, transparent 2px);
          background-size: 20px 20px;
        }

        .halftone {
          background-image: radial-gradient(circle, rgba(255, 102, 178, 0.15) 1px, transparent 1px);
          background-size: 8px 8px;
        }
      `}</style>

      <div className="comic-bg min-h-screen relative overflow-hidden dots-pattern">
        {/* Decorative Clouds */}
        <div ref={el => cloudRefs.current[0] = el} className="absolute top-10 left-10 w-32 h-20 bg-white rounded-full opacity-80"></div>
        <div ref={el => cloudRefs.current[1] = el} className="absolute top-20 right-20 w-40 h-24 bg-white rounded-full opacity-70"></div>
        <div ref={el => cloudRefs.current[2] = el} className="absolute bottom-32 left-32 w-36 h-22 bg-white rounded-full opacity-75"></div>
        <div ref={el => cloudRefs.current[3] = el} className="absolute bottom-20 right-10 w-44 h-26 bg-white rounded-full opacity-80"></div>

        {/* Stars */}
        <div ref={el => starsRef.current[0] = el} className="absolute top-32 left-1/4 text-yellow-400 text-4xl">★</div>
        <div ref={el => starsRef.current[1] = el} className="absolute top-64 right-1/3 text-blue-300 text-3xl">★</div>
        <div ref={el => starsRef.current[2] = el} className="absolute bottom-40 left-1/3 text-pink-400 text-3xl">★</div>

        {/* Main Content Container */}
        <div className="relative z-10 container mx-auto px-4 py-16">
          {/* BOOM Header */}
          <div className="text-center mb-12">
            <div 
              ref={boomRef}
              className="inline-block relative"
            >
              <div className="absolute inset-0 bg-pink-500 rounded-full blur-xl opacity-50"></div>
              <div className="relative bg-gradient-to-br from-pink-400 via-pink-500 to-red-500 px-12 py-6 rounded-3xl border-4 border-black transform -rotate-2">
                <h1 className="comic-font text-7xl font-bold text-white stroke-text">ABOUT US</h1>
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-yellow-400 rounded-full border-4 border-black"></div>
                <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-cyan-400 rounded-full border-4 border-black"></div>
              </div>
            </div>
          </div>

          {/* Content Box */}
          <div ref={contentRef} className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl border-8 border-black p-8 md:p-12 relative halftone">
              {/* Lightning bolts decoration */}
              <div className="absolute -top-8 -left-8 w-0 h-0 border-l-[40px] border-l-transparent border-r-[40px] border-r-transparent border-b-[60px] border-b-yellow-400 transform rotate-12"></div>
              <div className="absolute -bottom-8 -right-8 w-0 h-0 border-l-[40px] border-l-transparent border-r-[40px] border-r-transparent border-b-[60px] border-b-red-400 transform -rotate-45"></div>

              {/* Welcome Text */}
              <div className="mb-8 text-center">
                <h2 className="comic-font text-4xl md:text-5xl font-bold text-black mb-4">
                  Welcome to <span className="text-pink-500">Teezines</span> 
                </h2>
                <p className="comic-font text-2xl text-gray-700 italic">
                  – where stories live on fabric.
                </p>
              </div>

              {/* Main Content */}
              <div className="space-y-6 comic-font text-lg text-gray-800">
                <p className="leading-relaxed">
                  We're not just another streetwear brand. We're building a <span className="font-bold text-pink-500">movement</span> where every T-shirt is a canvas of expression – from mythological legends and epic battles to bold manga sketches and modern street vibes.
                </p>

                <div className="bg-yellow-100 border-4 border-black rounded-2xl p-6 my-8">
                  <h3 className="comic-font text-2xl font-bold mb-4 text-black">At Teezines, we believe fashion should tell a story:</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">🎭</span>
                      <div>
                        <strong className="text-orange-600">Know Your History, Show Your History</strong> – Bringing timeless tales from mythology and culture into comic-inspired prints.
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">✨</span>
                      <div>
                        <strong className="text-blue-600">Create Your Own Tee</strong> – Because your style deserves to be as unique as your story.
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">👕</span>
                      <div>
                        <strong className="text-purple-600">Quality First</strong> – Choose your fabric, your fit, your comfort. We don't compromise on what touches your skin.
                      </div>
                    </div>
                  </div>
                </div>

                <p className="leading-relaxed">
                  Our journey started with a simple thought – <em>why wear something ordinary when your clothes can speak for you?</em> From our first sketches to full-fledged collections, every design is made with passion, creativity, and the drive to spark conversations.
                </p>

                <div className="bg-gradient-to-r from-pink-400 to-purple-500 border-4 border-black rounded-2xl p-6 text-white">
                  <p className="leading-relaxed font-bold text-xl">
                    Teezines isn't just about clothing. It's about <span className="text-yellow-300">community</span>, <span className="text-yellow-300">culture</span>, and <span className="text-yellow-300">creativity</span> stitched together.
                  </p>
                </div>

                <p className="leading-relaxed text-center text-xl font-bold">
                  Whether you're an anime geek, a mythology enthusiast, or just someone who loves to stand out – there's a story waiting for you here. 🚀
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom decorative elements */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cyan-600 to-transparent opacity-30"></div>
      </div>
    </>
  );
}