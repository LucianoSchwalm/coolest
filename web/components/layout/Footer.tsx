import { Link } from '@/navigation';
import { useTranslations } from 'next-intl';
import { FaInstagram, FaPinterestP } from 'react-icons/fa'; 

export default function Footer() {
  const t = useTranslations('Footer');

  return (
    <div className="w-full">
      {/* Newsletter Section */}
      <section className="bg-brand-pink py-16 px-[5%] text-center text-brand-black">
        <p className="text-3xl max-w-2xl mx-auto mb-8 font-medium">
          {t('newsletterTitle', { defaultMessage: "Seja a primeira a saber novidades Coolest sobre moda, marketing e comportamento" })}
        </p>
        <form className="flex justify-center gap-4 flex-wrap w-full">
          <input 
            type="text" 
            placeholder={t('namePlaceholder')} 
            className="px-6 py-4 border-2 border-brand-black bg-white w-[250px] text-base font-bold uppercase text-brand-blue text-center rounded-md placeholder:text-brand-blue placeholder:text-center focus:outline-none focus:ring-1 focus:ring-brand-blue" 
          />
          <input 
            type="email" 
            placeholder={t('emailPlaceholder')} 
            className="px-6 py-4 border-2 border-brand-black bg-white w-[400px] text-base font-bold uppercase text-brand-blue text-center rounded-md placeholder:text-brand-blue placeholder:text-center focus:outline-none focus:ring-1 focus:ring-brand-blue" 
          />
          <button 
            type="button" 
            className="cursor-pointer px-10 py-4 bg-brand-blue text-brand-cream text-base font-bold uppercase rounded-md border-2 border-brand-black hover:bg-brand-blue/90 transition-opacity"
          >
            {t('subscribeButton')}
          </button>
        </form>
      </section>

      {/* Main Footer */}
      <footer className="bg-brand-black text-brand-cream py-16 px-[5%]">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          {/* Left Column: Links & Contact */}
          <div className="flex flex-col gap-1 text-lg">
            <Link href="/" className="hover:text-brand-pink transition-colors">{t('home')}</Link>
            <Link href="/contact" className="hover:text-brand-pink transition-colors">{t('contact')}</Link>
            <Link href="/team" className="hover:text-brand-pink transition-colors">{t('team')}</Link>
            
            <div className="mt-8 flex flex-col gap-1">
              <a href={`mailto:${t('email')}`} className="hover:text-brand-pink transition-colors">{t('email')}</a>
              <a href="tel:+5548988284887" className="hover:text-brand-pink transition-colors">{t('phone')}</a>
            </div>
          </div>

          {/* Right Column: Policies & Socials */}
          <div className="flex flex-col items-start md:items-end gap-1 text-sm">
               <div className="text-right flex flex-col gap-1">
                 <p>
                  {t('privacy')} <strong className="ml-1 text-brand-cream cursor-pointer hover:text-brand-pink transition-colors">{t('clickHere')}</strong>
                 </p>
                 <p>
                  {t('cookies')} <strong className="ml-1 text-brand-cream cursor-pointer hover:text-brand-pink transition-colors">{t('clickHere')}</strong>
                 </p>
               </div>
               
               <div className="flex gap-4 justify-end mt-4">
                  <div className="w-20 h-20 rounded-full border-2 border-brand-pink flex items-center justify-center text-brand-pink hover:bg-brand-pink hover:text-brand-black transition-all cursor-pointer">
                    <FaInstagram size={40} />
                  </div>
                  <div className="w-20 h-20 rounded-full border-2 border-brand-pink flex items-center justify-center text-brand-pink font-bold text-lg hover:bg-brand-pink hover:text-brand-black transition-all cursor-pointer">
                    <FaPinterestP size={40} />
                  </div>
               </div>
          </div>
        </div>

        <div className="text-center text-brand-cream text-xs font-bold uppercase tracking-widest">
          {t('copyright')}
        </div>
      </footer>
    </div>
  );
}
