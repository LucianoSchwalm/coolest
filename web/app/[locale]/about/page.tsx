import AboutHero from '@/components/about/AboutHero';
import WhereWeAre from '@/components/about/WhereWeAre';
import OurTeam from '@/components/about/OurTeam';
import { useLocale } from 'next-intl';

export default function About() {
  const locale = useLocale();
  
  return (
    <main>
      <AboutHero />
      <WhereWeAre />
      <OurTeam locale={locale} />
    </main>
  );
}

