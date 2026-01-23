import { useTranslations } from 'next-intl';


export default function CasesSection() {
  const t = useTranslations('Home.cases');

  return (
    <section className="bg-brand-black py-16 px-[5%] text-center text-brand-gold">
      <h2 className="text-4xl mb-12 italic text-brand-gold uppercase">{t('title')}</h2>
      
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {/* Case 1 */}
        <div className="flex-1 min-w-[300px] bg-white flex flex-col">
           <div className="h-[300px] bg-[#ccc] w-full" />
           <p className="p-4 font-bold text-xs uppercase text-brand-black bg-[#f0f0f0]">{t('case1')}</p>
        </div>

        {/* Case 2 */}
        <div className="flex-1 min-w-[300px] bg-white flex flex-col">
           <div className="h-[300px] bg-[#ccc] w-full" />
           <p className="p-4 font-bold text-xs uppercase text-brand-black bg-[#f0f0f0]">{t('case2')}</p>
        </div>

        {/* Case 3 */}
        <div className="flex-1 min-w-[300px] bg-white flex flex-col">
           <div className="h-[300px] bg-[#ccc] w-full" />
           <p className="p-4 font-bold text-xs uppercase text-brand-black bg-[#f0f0f0]">{t('case3')}</p>
        </div>
      </div>

      <a href="/portfolio" className="text-brand-gold underline uppercase font-bold cursor-pointer">{t('portfolioLink')}</a>
    </section>
  );
}
