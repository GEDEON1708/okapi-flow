'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);
  
  const images = [
    '/images/img-hero-1.jpg',
    '/images/img-hero-2.jpg',
    '/images/img-hero-3.jpg',
    '/images/img-hero-4.jpg',
    '/images/img-hero-5.jpg',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000); // Muda a cada 4 segundos

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden -mt-[140px] pt-[180px]">
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={images[currentImage]}
              alt={`Hero Background ${currentImage + 1}`}
              fill
              className="object-cover object-top"
              priority={currentImage === 0}
              quality={85}
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Gradient Overlay suave para legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-20 text-center text-white px-4 max-w-6xl py-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-4"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-3 tracking-wider font-sans">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-block text-white drop-shadow-2xl"
            >
              OKAPI
            </motion.span>
            {' '}
            <motion.span
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="inline-block bg-gradient-to-r from-accent via-yellow-400 to-accent bg-clip-text text-transparent drop-shadow-2xl"
            >
              FLOW
            </motion.span>
          </h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto max-w-xs origin-center"
          ></motion.div>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-base md:text-lg lg:text-xl mb-12 font-serif italic tracking-wide text-white/95 drop-shadow-lg"
        >
          Estilo Contemporâneo para Homens de Distinção
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8"
        >
          <Link
            href="/products"
            className="relative bg-gradient-to-r from-accent to-yellow-500 text-primary px-6 py-2.5 rounded-full font-semibold text-sm hover:shadow-xl hover:shadow-accent/50 transition-all duration-300 hover:scale-105 hover:from-yellow-500 hover:to-accent"
          >
            Explorar Coleção
          </Link>
          
          <Link
            href="/products?discount=true"
            className="border-2 border-white text-white px-6 py-2.5 rounded-full font-semibold hover:bg-white hover:text-primary transition-all duration-300 text-sm backdrop-blur-sm hover:scale-105 hover:border-accent"
          >
            Ofertas Especiais
          </Link>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="grid grid-cols-3 gap-3 max-w-xl mx-auto"
        >
          {[
            { value: "2 peças", discount: "10% OFF" },
            { value: "3 peças", discount: "20% OFF" },
            { value: "4+ peças", discount: "30% OFF" }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                delay: 1.4 + (index * 0.15),
                type: "spring",
                stiffness: 200
              }}
              whileHover={{ y: -3, scale: 1.03 }}
              className="bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20 hover:border-accent/50 transition-all duration-300"
            >
              <p className="text-accent text-lg md:text-xl font-black mb-1">{item.discount}</p>
              <p className="text-white/90 text-[10px] md:text-xs font-medium">{item.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
