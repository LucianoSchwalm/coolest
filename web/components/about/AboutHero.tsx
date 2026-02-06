import { useTranslations } from 'next-intl';

export default function AboutHero() {
  const t = useTranslations('About');

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/about-bg.jpg')" }}
      >
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16 lg:px-24 h-full flex items-center">
        <div className="max-w-[700px] text-white">
          {/* Title */}
          <h1 className="flex items-baseline gap-1 mb-8">
            <span className="font-montserrat font-light text-[40px] md:text-[50px] lg:text-[60px] tracking-tight text-brand-pink uppercase">
              {t('titlePrefix')}
            </span>
            <span className="font-montserrat font-bold text-[40px] md:text-[50px] lg:text-[60px] tracking-tight text-brand-pink stroke-text">
              {t('titleSuffix')}
            </span>
          </h1>

          {/* Description */}
          <div className="text-lg md:text-xl lg:text-2xl leading-relaxed font-light mb-12">
            {t.rich('description', {
              bold: (chunks) => <strong className="font-bold">{chunks}</strong>,
              underline: (chunks) => <span className="underline decoration-1 underline-offset-4">{chunks}</span>
            })}
          </div>

          {/* CTA Link */}
          <a href="/contact" className="inline-block border-b-2 border-brand-pink pb-1 text-brand-pink font-bold text-lg tracking-widest hover:text-white hover:border-white transition-colors duration-300 uppercase">
            {t('cta')}
          </a>
        </div>
      </div>
    </section>
  );
}
