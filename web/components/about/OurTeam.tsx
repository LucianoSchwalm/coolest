
import { getTranslations } from 'next-intl/server';
import { PrismaClient } from '@prisma/client';


const prisma = new PrismaClient();

interface TeamMember {
  id: string;
  imagePath: string;
  name: string;
  role: string;
  description: string;
}

async function getTeamMembers(locale: string): Promise<TeamMember[]> {
  // Casting to any to avoid TS errors if types are not yet refreshed in IDE
  const members = await (prisma as any).teamMember.findMany({
    orderBy: { order: 'asc' },
    include: {
      translations: {
        where: { locale }
      }
    }
  });

  return members.map((member: any) => {
    const t = member.translations[0] || {};
    return {
      id: member.id,
      imagePath: member.imagePath,
      name: t.name,
      role: t.role,
      description: t.description
    };
  });
}

export default async function OurTeam({ locale }: { locale: string }) {
  const t = await getTranslations('OurTeam');
  const members = await getTeamMembers(locale);

  return (
    <section className="w-full bg-brand-cream py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[40px] md:text-[60px] font-montserrat font-bold text-brand-blue tracking-tight mb-8">
            {t('title')}
          </h2>
          <p className="text-brand-black text-lg md:text-xl font-light max-w-4xl mx-auto leading-relaxed">
            {t('description')}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {members.map((member) => (
            <div key={member.id} className="bg-white p-6 shadow-sm flex flex-col items-center text-center">
              {/* Image */}
              <div className="w-full aspect-square mb-6 overflow-hidden">
                <img 
                  src={member.imagePath} 
                  alt={member.name} 
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Info */}
              <h3 className="text-brand-blue font-bold text-xl uppercase mb-1 font-montserrat tracking-wide">
                {member.name}
              </h3>
              <p className="text-brand-black font-bold text-xs uppercase tracking-widest mb-4">
                {member.role}
              </p>
              <p className="text-gray-600 font-light text-sm leading-relaxed max-w-[280px]">
                {member.description}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Link */}
        <div className="text-center">
           <a href="/services" className="inline-block border-b-2 border-brand-pink pb-1 text-brand-pink font-bold text-lg tracking-widest hover:text-brand-black hover:border-brand-black transition-colors duration-300 uppercase">
            {t('cta')}
          </a>
        </div>

      </div>
    </section>
  );
}
