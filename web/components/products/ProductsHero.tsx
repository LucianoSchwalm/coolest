import { useTranslations } from 'next-intl';

export default function ProductsHero() {
  const t = useTranslations('Products');

  return (
    <section className="w-full min-h-[90vh] bg-brand-cream flex items-center overflow-hidden relative">
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="flex flex-col items-start z-10 pt-20 md:pt-0">
          <h1 className="font-montserrat font-bold italic text-brand-blue tracking-tighter leading-none mb-8">
            <span className="block text-[60px] md:text-[100px] lg:text-[120px]">Coolest</span>
            <span className="block text-[60px] md:text-[100px] lg:text-[120px] -mt-4 md:-mt-8">Reset</span>
          </h1>
          
          <p className="font-montserrat text-brand-black text-xl md:text-3xl font-light leading-tight max-w-xl mb-12">
            {t.rich('description', {
              bold: (chunks) => <strong className="font-bold">{chunks}</strong>,
              br: () => <br />
            })}
          </p>

          <button className="bg-brand-blue text-white font-bold text-lg md:text-xl px-12 py-4 rounded-lg hover:bg-blue-800 transition-colors shadow-lg uppercase tracking-wide">
            {t('cta')}
          </button>
        </div>

        {/* Right Image */}
        <div className="relative h-[50vh] md:h-[90vh] w-full flex items-end justify-center md:justify-end">
          <img 
            src="/products/29.png" 
            alt="Coolest Reset Model" 
            className="h-full w-auto object-contain object-bottom"
          />
        </div>

      </div>
    </section>
  );
}
