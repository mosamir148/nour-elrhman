import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import EnrollButton from './EnrollButton';

const HeroSlider = () => {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: t('hero.slide1.title'),
      subtitle: t('hero.slide1.subtitle'),
      cta: t('hero.slide1.cta'),
      bgGradient: 'from-blue-500 to-purple-600',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80'
    },
    {
      id: 2,
      title: t('hero.slide2.title'),
      subtitle: t('hero.slide2.subtitle'),
      cta: t('hero.slide2.cta'),
      bgGradient: 'from-green-500 to-teal-600',
      image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=1200&q=80'
    },
    {
      id: 3,
      title: t('hero.slide3.title'),
      subtitle: t('hero.slide3.subtitle'),
      cta: t('hero.slide3.cta'),
      bgGradient: 'from-orange-500 to-red-600',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80'
    },
    {
      id: 4,
      isVerse: true,
      arabic: t('hero.verse.arabic'),
      translation: t('hero.verse.translation'),
      reference: t('hero.verse.reference'),
      cta: t('hero.verse.cta'),
      bgGradient: 'from-indigo-600 via-purple-600 to-pink-600',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[500px] md:h-[600px] overflow-hidden bg-gray-900">
      <AnimatePresence mode="wait">
        {slides.map((slide, index) => (
          index === currentSlide && (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              {/* Background Image with Overlay */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgGradient} opacity-80`}></div>
              </div>

              {/* Content */}
              <div className="relative h-full flex items-center justify-center px-4">
                <div className="max-w-4xl mx-auto text-center text-white">
                  {slide.isVerse ? (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="space-y-6"
                    >
                      <div className="mb-8">
                        <div className="w-16 h-1 bg-white/50 mx-auto mb-6"></div>
                        <h2 className="text-4xl md:text-6xl font-bold font-arabic mb-4 leading-relaxed">
                          {slide.arabic}
                        </h2>
                        <div className="w-16 h-1 bg-white/50 mx-auto mt-6"></div>
                      </div>
                      <p className="text-xl md:text-2xl font-light mb-2">
                        {slide.translation}
                      </p>
                      <p className="text-sm md:text-base text-white/80 italic">
                        {slide.reference}
                      </p>
                      <EnrollButton className="mt-8 px-8 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg">
                        {slide.cta}
                      </EnrollButton>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="space-y-6"
                    >
                      <h2 className="text-4xl md:text-6xl font-bold mb-4">
                        {slide.title}
                      </h2>
                      <p className="text-xl md:text-2xl font-light text-white/90">
                        {slide.subtitle}
                      </p>
                      <EnrollButton className="mt-6 px-8 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg">
                        {slide.cta}
                      </EnrollButton>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )
        ))}
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide 
                ? 'bg-white w-8' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
