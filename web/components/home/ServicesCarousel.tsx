'use client';

import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function ServicesCarousel({ services, t }: { services: any[], t: any }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [
    Autoplay({ delay: 4000, stopOnInteraction: false })
  ]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="relative group/carousel">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-4">
          {services.map((service) => {
            const translation = service.translations[0] || {};
            return (
              <div key={service.id} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] min-w-0 pl-4 h-auto">
                <div className="relative bg-white border border-gray-200 flex flex-col group h-full">
                  <div className="h-service-card bg-gray-300 relative overflow-hidden shrink-0">
                    <Image
                      src={service.imagePath}
                      alt={translation.title || 'Service Image'}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-8 bg-brand-black text-white grow flex flex-col items-center text-center relative z-10">
                    <span className="bg-brand-blue text-white px-4 py-2 font-bold uppercase -mt-14 mb-4 z-20 inline-flex items-center justify-center min-h-14 text-2xl">
                      {translation.title || 'Untitled'}
                    </span>
                    <p className="text-sm leading-relaxed mb-8 grow">
                      {translation.description || ''}
                    </p>
                    <a href="#" className="mt-auto px-8 py-3 border border-brand-pink text-brand-pink text-xs font-bold uppercase tracking-widest hover:bg-brand-pink hover:text-brand-black transition-all duration-300">
                      {translation.linkText || 'VER MAIS'}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <button 
        onClick={scrollPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 cursor-pointer text-brand-blue opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 hover:scale-125"
        aria-label="Previous slide"
      >
        <ChevronLeft size={60} strokeWidth={5} />
      </button>
      
      <button 
        onClick={scrollNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 cursor-pointer text-brand-blue opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 hover:scale-125"
        aria-label="Next slide"
      >
        <ChevronRight size={60} strokeWidth={5} />
      </button>
    </div>
  );
}
