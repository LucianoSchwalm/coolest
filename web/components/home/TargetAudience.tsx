import { useTranslations } from 'next-intl';


export default function TargetAudience() {
  const t = useTranslations('Home.targetAudience');

  return (
    <section className="text-center">
      <h2 className="text-brand-blue text-5xl font-black my-12 uppercase">{t('title')}</h2>
      
      <div className="bg-brand-blue text-white py-8 px-[5%] text-2xl font-bold border-y border-brand-black">
        {t('item1')}
      </div>
      
      <div className="bg-brand-pink text-brand-black py-8 px-[5%] text-2xl font-bold border-b border-brand-black">
        {t('item2')}
      </div>
      
      <div className="bg-[#f0f0f0] text-brand-blue py-8 px-[5%] text-2xl font-bold border-b border-brand-black">
        {t('item3')}
      </div>
      
      <div className="bg-brand-black text-brand-pink py-8 px-[5%] text-2xl font-bold border-b border-brand-black">
        {t('item4')}
      </div>

      <div className="py-12 px-[5%] bg-[#fcfcfc] flex flex-col items-center gap-6">
        <p className="text-brand-black text-xl font-bold mb-8">{t('bottomText')}</p>
        <a href="/contact" className="px-8 py-3 border border-brand-blue text-brand-blue text-md font-bold uppercase tracking-widest hover:bg-brand-blue hover:text-white transition-all duration-300 inline-block">
          {t('workWithUs')}
        </a>
      </div>
    </section>
  );
}
