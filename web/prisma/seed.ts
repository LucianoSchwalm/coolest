const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const services = [
    {
      imagePath: '/management.jpg',
      order: 1,
      translations: {
        create: [
          {
            locale: 'pt',
            title: 'Gerenciamento',
            description: 'Estar nas redes sociais não é apenas postar. É construir uma presença que atrai, conecta e converte. É a diferença entre apenas existir online e se tornar a marca que todo mundo quer seguir, compartilhar e comprar.',
            linkText: 'VER MAIS'
          },
          {
            locale: 'en',
            title: 'Management',
            description: '[EN] Estar nas redes sociais não é apenas postar. É construir uma presença que atrai, conecta e converte.',
            linkText: 'SEE MORE'
          }
        ]
      }
    },
    {
      imagePath: '/branding.jpg',
      order: 2,
      translations: {
        create: [
          {
            locale: 'pt',
            title: 'Branding',
            description: 'Sua marca ganha consistência, desejo e presença. Um investimento único que traduz a essência do seu negócio em imagem e abre caminho para crescer com confiança.',
            linkText: 'VER MAIS'
          },
          {
            locale: 'en',
            title: 'Branding',
            description: '[EN] Sua marca ganha consistência, desejo e presença.',
            linkText: 'SEE MORE'
          }
        ]
      }
    },
    {
      imagePath: '/creative-direction.jpg',
      order: 3,
      translations: {
        create: [
          {
            locale: 'pt',
            title: 'Direção Criativa',
            description: 'Sua marca ganha visão, coerência e impacto visual. Um investimento estratégico que transforma ideias em imagens com intenção, traduzindo conceito, estética e narrativa em decisões criativas claras.',
            linkText: 'VER MAIS'
          },
          {
            locale: 'en',
            title: 'Creative Direction',
            description: '[EN] Sua marca ganha visão, coerência e impacto visual.',
            linkText: 'SEE MORE'
          }
        ]
      }
    },
    {
      imagePath: '/marketing.jpg',
      order: 4,
      translations: {
        create: [
          {
            locale: 'pt',
            title: 'Marketing 360',
            description: 'Sua marca conta com uma equipe de marketing completa, estratégica e criativa, olhando para o todo. Um investimento contínuo que integra planejamento, conteúdo, comunicação e performance, para estruturar, escalar e fortalecer o seu negócio com visão de longo prazo.',
            linkText: 'VER MAIS'
          },
          {
            locale: 'en',
            title: 'Marketing 360',
            description: '[EN] Sua marca conta com uma equipe de marketing completa.',
            linkText: 'SEE MORE'
          }
        ]
      }
    },
    {
      imagePath: '/product-design.jpg',
      order: 5,
      translations: {
        create: [
          {
            locale: 'pt',
            title: 'Design de Materiais',
            description: 'Sua marca se expressa nos detalhes. Criamos materiais que traduzem identidade, cuidado e personalidade em cada ponto de contato.',
            linkText: 'VER MAIS'
          },
          {
            locale: 'en',
            title: 'Materials Design',
            description: '[EN] Sua marca se expressa nos detalhes.',
            linkText: 'SEE MORE'
          }
        ]
      }
    }
  ];

  console.log('Seeding services...');
  
  // Clear existing
  await prisma.serviceTranslation.deleteMany();
  await prisma.service.deleteMany();
  
  for (const service of services) {
    await prisma.service.create({
      data: service
    });
  }

  console.log('Seeding completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
