import { prisma } from "../src/lib/prisma";

const barbershopsData = [
  {
    name: "Vintage Barber",
    address: "Avenida São Sebastião, 357, São Paulo",
    description:
      "Bem-vindo à Vintage Barber, onde tradição encontra estilo. Nossa equipe de mestres barbeiros transforma cortes de cabelo e barbas em obras de arte. Em um ambiente acolhedor, promovemos confiança, estilo e uma comunidade unida.",
    imageUrl: "/assets/barbershop-vintage.png",
    phones: ["(11) 98204-5108", "(11) 99503-2351"],
    rating: 5.0,
    ratingsCount: 889,
  },
  {
    name: "Clássica Cortez",
    address: "Rua Castro Alves, 331, São Paulo",
    description:
      "Na Clássica Cortez, cada detalhe é pensado para oferecer uma experiência premium de barbearia tradicional. Cortes precisos, navalha quente e atendimento personalizado para o homem moderno.",
    imageUrl: "/assets/barbershop-classica.png",
    phones: ["(11) 98204-5108", "(11) 99503-2351"],
    rating: 5.0,
    ratingsCount: 412,
  },
  {
    name: "Los Barberos",
    address: "Rua Sete de Setembro, 428, São Paulo",
    description:
      "Ambiente descontraído, música boa e profissionais especialistas em fades, barbas desenhadas e cuidados capilares. Venha viver a experiência Los Barberos.",
    imageUrl: "/assets/barbershop-losbarberos.png",
    phones: ["(11) 98204-5108", "(11) 99503-2351"],
    rating: 5.0,
    ratingsCount: 325,
  },
  {
    name: "Homem Elegante",
    address: "Rua Projetada, 529, São Paulo",
    description:
      "Referência em estilo e bem-estar masculino em São Paulo. Oferecemos serviços completos de cabelo, barba e relaxamento com produtos de alta performance.",
    imageUrl: "/assets/barbershop-homemelegante.png",
    phones: ["(11) 98204-5108", "(11) 99503-2351"],
    rating: 5.0,
    ratingsCount: 278,
  },
];

const servicesTemplate = [
  {
    name: "Corte de Cabelo",
    description: "Estilo personalizado com as últimas tendências.",
    imageUrl: "/assets/service-cabelo.png",
    price: 50.0,
    category: "Cabelo",
  },
  {
    name: "Barba",
    description: "Modelagem completa para destacar sua masculinidade.",
    imageUrl: "/assets/service-barba.png",
    price: 45.0,
    category: "Barba",
  },
  {
    name: "Pézinho",
    description: "Acabamento perfeito para um visual renovado.",
    imageUrl: "/assets/service-pezinho.png",
    price: 20.0,
    category: "Acabamento",
  },
  {
    name: "Sobrancelha",
    description: "Expressão acentuada com modelagem precisa.",
    imageUrl: "/assets/service-sobrancelha.png",
    price: 25.0,
    category: "Sobrancelha",
  },
  {
    name: "Massagem",
    description: "Relaxe e renove com nossos tratamentos revitalizantes.",
    imageUrl: "/assets/service-massagem.png",
    price: 35.0,
    category: "Massagem",
  },
  {
    name: "Hidratação",
    description: "Fios hidratados, macios e brilhantes.",
    imageUrl: "/assets/service-hidratacao.png",
    price: 30.0,
    category: "Hidratação",
  },
];

async function main() {
  await prisma.review.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.barbershopService.deleteMany();
  await prisma.barbershop.deleteMany();
  await prisma.user.deleteMany();

  const createdBarbershops = [];
  for (const shop of barbershopsData) {
    const created = await prisma.barbershop.create({
      data: shop,
    });
    await prisma.barbershopService.createMany({
      data: servicesTemplate.map((service) => ({
        name: service.name,
        description: service.description,
        imageUrl: service.imageUrl,
        price: service.price,
        category: service.category,
        barbershopId: created.id,
      })),
    });
    createdBarbershops.push(created);
  }

  const defaultUser = await prisma.user.create({
    data: {
      name: "Feriani",
      email: "feriani@gfbarber.com",
      image: "/assets/user-avatar.png",
    },
  });

  const vintageBarber = createdBarbershops[0];
  const corteService = vintageBarber
    ? await prisma.barbershopService.findFirst({
        where: {
          barbershopId: vintageBarber.id,
          name: "Corte de Cabelo",
        },
      })
    : null;

  if (vintageBarber && corteService) {
    const upcomingDate = new Date();
    upcomingDate.setDate(upcomingDate.getDate() + 2);
    upcomingDate.setHours(9, 45, 0, 0);

    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 5);
    pastDate.setHours(14, 15, 0, 0);

    await prisma.booking.createMany({
      data: [
        {
          userId: defaultUser.id,
          barbershopId: vintageBarber.id,
          serviceId: corteService.id,
          date: upcomingDate,
        },
        {
          userId: defaultUser.id,
          barbershopId: vintageBarber.id,
          serviceId: corteService.id,
          date: pastDate,
        },
      ],
    });
  }

  console.log(
    `Seeded ${createdBarbershops.length} barbershops, ${
      createdBarbershops.length * servicesTemplate.length
    } services, 1 user, and 2 sample bookings.`,
  );
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
