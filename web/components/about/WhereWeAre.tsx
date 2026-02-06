import { useTranslations } from 'next-intl';

export default function WhereWeAre() {
  const t = useTranslations('WhereWeAre');

  const locations = [
    { id: 'usa', top: '35%', left: '22%', label: 'EUA' },
    { id: 'ireland', top: '28%', left: '46%', label: 'IRLANDA' },
    { id: 'switzerland', top: '32%', left: '50%', label: 'SUÍÇA' },
    { id: 'spain', top: '36%', left: '48%', label: 'ESPANHA' },
    { id: 'portugal', top: '38%', left: '46%', label: 'PORTUGAL' },
    { id: 'brazil', top: '65%', left: '32%', label: 'BRASIL' },
    { id: 'australia', top: '75%', left: '85%', label: 'AUSTRÁLIA' }
  ];

  return (
    <section className="w-full">
      {/* Title Section - Light Background */}
      <div className="w-full bg-brand-cream py-16 text-center">
        <h2 className="text-[40px] md:text-8xl font-montserrat font-bold tracking-tight">
          <span className="text-brand-blue italic">WHERE</span>
          <span className="text-brand-blue">WE</span>
          <span className="text-brand-blue italic">ARE</span>
        </h2>
      </div>

      {/* Map Section - Dark Background */}
      <div className="w-full bg-brand-black text-white py-16 md:py-24 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16 text-center">
          
          {/* Subtitle */}
          <p className="text-lg md:text-xl font-light mb-16 max-w-lg mx-auto">
            {t.rich('subtitle', {
              bold: (chunks) => <strong className="font-bold">{chunks}</strong>
            })}
          </p>

          {/* Map Container */}
          <div className="relative w-full max-w-5xl mx-auto aspect-video md:aspect-2/1">
             {/* Map Image */}
             <div 
               className="absolute inset-0 bg-contain bg-center bg-no-repeat"
               style={{ backgroundImage: "url('/map.png')" }}
             >
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
