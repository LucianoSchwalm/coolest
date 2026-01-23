import { useTranslations } from 'next-intl';


export default function TargetAudience() {
  const t = useTranslations('Home.targetAudience');

  return (
    <section className="text-center">
      <h2 className="text-brand-blue text-4xl font-black my-12 uppercase">{t('title')}</h2>
      
      <div className="bg-brand-blue text-white py-8 px-[5%] text-xl font-bold">
        {t('item1')}
      </div>
      
      <div className="bg-brand-pink text-brand-black py-8 px-[5%] text-xl font-bold">
        {t('item2')}
      </div>
      
      <div className="bg-[#f0f0f0] text-brand-blue py-8 px-[5%] text-xl font-bold">
        {t('item3')}
      </div>
      
      <div className="bg-brand-black text-brand-pink py-8 px-[5%] text-xl">
        {t('item4')}
      </div>

      <div className="py-12 px-[5%] bg-[#fcfcfc] flex flex-col items-center gap-6">
        <p className="text-[#666] text-lg">{t('bottomText')}</p>
        <a href="/contact" className="text-brand-blue font-black underline uppercase text-base">{t('workWithUs')}</a>
      </div>
    </section>
  );
}
