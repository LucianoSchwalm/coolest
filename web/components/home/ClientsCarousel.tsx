'use client';

import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';

const CLIENT_LOGOS = [
  '1.png', '2.png', '3.png', '4.png', '5.png', '6.png', 
  '7.png', '8.png', '9.png', '10.png', '11.png', '12.png', 
  '13.png', '14.png', '16.png', '17.png', '18.png'
];

export default function ClientsCarousel() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: 'center', dragFree: true }, [
    Autoplay({ delay: 2000, stopOnInteraction: false, playOnInit: true })
  ]);

  return (
    <div className="overflow-hidden py-4" ref={emblaRef}>
      <div className="flex touch-pan-y items-center">
        {CLIENT_LOGOS.map((logo, index) => (
          <div key={index} className="flex-[0_0_33.33%] md:flex-[0_0_20%] lg:flex-[0_0_16.66%] min-w-0 px-4 flex items-center justify-center">
            <div className="h-48 w-full grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100">
               <Image 
                 src={`/clients/${logo}`}
                 alt={`Client ${index}`}
                 fill
                 className="object-cover brightness-0 invert h-full w-full" 
               />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
