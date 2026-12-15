require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.cliente.createMany({
    skipDuplicates: true,
    data: [
      {
        nome: 'Maria Silva',
        telefone: '(11) 90000-0001',
        email: 'maria.silva@email.com',
        consentimento: true,
        status: 'ativo',
      },
      {
        nome: 'Ana Oliveira',
        telefone: '(11) 90000-0002',
        email: 'ana.oliveira@email.com',
        consentimento: true,
        status: 'ativo',
      },
      {
        nome: 'Carla Souza',
        telefone: '(11) 90000-0003',
        email: '',
        consentimento: false,
        status: 'inativo',
      },
    ],
  });

  const totalProcedimentos = await prisma.procedimento.count();
  if (totalProcedimentos === 0) {
    await prisma.procedimento.createMany({
      data: [
        {
          nome: 'Limpeza de Pele Master',
          categoria: 'Facial',
          duracao: 90,
          preco: 180,
          cuidados: 'Evite sol e maquiagem por 24h e use protetor solar.',
        },
        {
          nome: 'Depilação a Laser',
          categoria: 'Laser',
          duracao: 30,
          preco: 150,
          cuidados: 'Evite sol e calor na área por 48h e use protetor solar.',
        },
        {
          nome: 'Drenagem Linfática',
          categoria: 'Corporal',
          duracao: 60,
          preco: 100,
          cuidados: 'Beba bastante água nas próximas horas.',
        },
      ],
    });
  }

  console.log('Seed executado com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });