import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Instagram } from 'lucide-react'; 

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
            className="px-10 py-4 bg-brand-blue text-white text-base font-bold uppercase rounded-md border-2 border-brand-black hover:bg-brand-blue/90 transition-opacity"
          >
            {t('subscribeButton')}
          </button>
        </form>
      </section>

      {/* Main Footer */}
      <footer className="bg-brand-black text-white py-12 px-[5%] text-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Left Column: Links & Contact */}
          <div className="flex flex-col gap-2">
            <Link href="/" className="opacity-80 hover:opacity-100 hover:text-white transition-colors">{t('home')}</Link>
            <Link href="/contact" className="opacity-80 hover:opacity-100 hover:text-white transition-colors">{t('contact')}</Link>
            <Link href="/team" className="opacity-80 hover:opacity-100 hover:text-white transition-colors">{t('team')}</Link>
            <br />
            <a href={`mailto:${t('email')}`} className="opacity-80 hover:opacity-100 hover:text-white transition-colors">{t('email')}</a>
            <a href="tel:+5548988284887" className="opacity-80 hover:opacity-100 hover:text-white transition-colors">{t('phone')}</a>
          </div>

          {/* Middle Column: Copyright/Branding */}
          <div className="flex items-center justify-end text-brand-gold">
             {/* Center space */}
          </div>

          {/* Right Column: Policies & Socials */}
          <div className="flex flex-col items-center md:items-end gap-2">
               <p>
                {t('privacy')} <strong>{t('clickHere')}</strong>
               </p>
               <p>
                {t('cookies')} <strong>{t('clickHere')}</strong>
               </p>
               <div className="flex gap-4 justify-end mt-2">
                  <Instagram color="#FFC0CB" className="cursor-pointer hover:opacity-80" />
                  <div className="w-6 h-6 rounded-full border-2 border-brand-pink flex items-center justify-center text-brand-pink font-bold text-xs cursor-pointer hover:opacity-80">P</div>
               </div>
          </div>
        </div>

        <div className="text-center mt-8 pt-4 border-t border-gray-800 text-brand-gold text-[10px] font-bold uppercase">
          {t('copyright')}
        </div>
      </footer>
    </div>
  );
}
