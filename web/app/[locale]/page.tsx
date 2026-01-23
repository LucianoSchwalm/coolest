import { useTranslations } from 'next-intl';

import ServicesGrid from '@/components/home/ServicesGrid';
import TargetAudience from '@/components/home/TargetAudience';
import CoolestClients from '@/components/home/CoolestClients';
import CasesSection from '@/components/home/CasesSection';

export default function Home() {
  const t = useTranslations('Home');

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden bg-brand-cream">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute top-0 left-0 w-full h-full object-cover z-10"
        >
          <source src="/banner-site.mp4" type="video/mp4" />
        </video>
        <div className="relative z-20 text-center max-w-[800px] p-8 w-full h-full flex flex-col justify-end items-center pb-24">
          <button className="px-12 py-4 text-base font-bold text-brand-pink bg-transparent border-2 border-brand-pink uppercase cursor-pointer transition-all duration-200 hover:bg-brand-pink hover:text-black">
            {t('heroButton')}
          </button>
        </div>
      </section>

      <ServicesGrid />
      
      <TargetAudience />
      {/* <CasesSection /> */}
      
      {/* Scroll Stopping Section */}
      <section className="w-full flex">
        <img 
          src="/scroll-stopping.jpg" 
          alt="Not Just Pretty. Scroll Stopping." 
          className="w-full h-auto block"
        />
      </section>
      <CoolestClients />
    </main>
  );
}
