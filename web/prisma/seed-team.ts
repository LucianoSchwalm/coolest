import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear existing to avoid duplicates if re-run (optional, but good for dev)
  await (prisma as any).teamMember.deleteMany({}) 

  const team = [
    {
      imagePath: '/team/Carol.jpg',
      order: 1,
      translations: {
        pt: { name: 'CAROLINE SCHWALM', role: 'FUNDADORA E ESTRATEGISTA', description: 'Especialista em Marketing para marcas de moda' },
        en: { name: 'CAROLINE SCHWALM', role: 'FOUNDER & STRATEGIST', description: 'Marketing Specialist for Fashion Brands' },
        es: { name: 'CAROLINE SCHWALM', role: 'FUNDADORA Y ESTRATEGA', description: 'Especialista en Marketing para marcas de moda' }
      }
    },
    {
      imagePath: '/team/Margarida.jpg',
      order: 2,
      translations: {
        pt: { name: 'MARGARIDA RAFAEL', role: 'DIRETORA CRIATIVA E SÓCIA', description: 'Designer especializada em branding e design digital' },
        en: { name: 'MARGARIDA RAFAEL', role: 'CREATIVE DIRECTOR & PARTNER', description: 'Designer specialized in branding and digital design' },
        es: { name: 'MARGARIDA RAFAEL', role: 'DIRECTORA CREATIVA Y SOCIA', description: 'Diseñadora especializada en branding y diseño digital' }
      }
    },
    {
      imagePath: '/team/Hamilly.jpg',
      order: 3,
      translations: {
        pt: { name: 'HAMILLY OLIVEIRA', role: 'GESTORA DE REDES SOCIAIS', description: 'Criatividade estratégica que conecta marcas e pessoas' },
        en: { name: 'HAMILLY OLIVEIRA', role: 'SOCIAL MEDIA MANAGER', description: 'Strategic creativity connecting brands and people' },
        es: { name: 'HAMILLY OLIVEIRA', role: 'GESTORA DE REDES SOCIALES', description: 'Creatividad estratégica que conecta marcas y personas' }
      }
    }
  ]

  console.log('Seeding team members...')

  for (const member of team) {
    const created = await (prisma as any).teamMember.create({
      data: {
        imagePath: member.imagePath,
        order: member.order,
        translations: {
          create: Object.entries(member.translations).map(([locale, t]) => ({
            locale,
            name: t.name,
            role: t.role,
            description: t.description
          }))
        }
      }
    })
    console.log(`Created member: ${member.translations.pt.name}`)
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
