import { useTranslations } from 'next-intl';
import { getLocale } from 'next-intl/server';
import prisma from '@/lib/prisma';
import ServicesCarousel from './ServicesCarousel';

export default async function ServicesGrid() {
  const tHome = useTranslations('Home');
  const locale = await getLocale();

  const services = await prisma.service.findMany({
    orderBy: {
      order: 'asc',
    },
    include: {
      translations: {
        where: {
          locale: locale
        }
      }
    }
  });

  // Helper to pass t function? No, we can't pass server functions to client easily.
  // We passed the resolved data. For static text, we can pass it as props or useNextIntlClientProvider (requires setup).
  // For simplicity, we will assume the translation is handled, but here 't' inside map was using 'useTranslations'.
  // We can pass a simple map or object, OR just fetch translations in the Client Component if we wrap it?
  // Easier: Pass the hardcoded strings 'VER MAIS' or fetch all translations.
  // Actually, 't' was used for title/desc but those are now from DB.
  // Only 'linkText' might be static fallbacks.
  // I will update ServicesCarousel to accept ready-to-render data or just handle it.
  
  return (
    <section className="py-12 px-[5%] bg-brand-cream">
      <h2 className="text-center text-5xl text-brand-blue mb-12 uppercase font-black">{tHome('whatWeDo')}</h2>
      
      <div className="max-w-[1400px] mx-auto">
         <ServicesCarousel services={services} t={{}} /> 
      </div>
    </section>
  );
}
