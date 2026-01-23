import { useTranslations } from 'next-intl';
import ClientsCarousel from './ClientsCarousel';

export default function CoolestClients() {
  const t = useTranslations('Footer');

  return (
    <section className="bg-brand-black py-20 px-0 text-center text-brand-pink">
      <h2 className="text-6xl font-black uppercase tracking-wide pb-8">{t('clubTitle')}</h2>
      
      <ClientsCarousel />
    </section>
  );
}
