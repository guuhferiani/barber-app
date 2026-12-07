import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BookingCard, type SerializedBooking } from "@/components/booking-card";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LoginPromptButton } from "@/components/login-prompt-button";

export const dynamic = "force-dynamic";

function serializeBooking(b: {
  id: string;
  date: Date;
  barbershop: {
    id: string;
    name: string;
    address: string;
    imageUrl: string;
    phones: string[];
  };
  service: {
    id: string;
    name: string;
    price: unknown;
  };
  review: {
    id: string;
    rating: number;
  } | null;
}): SerializedBooking {
  return {
    id: b.id,
    date: b.date.toISOString(),
    barbershop: {
      id: b.barbershop.id,
      name: b.barbershop.name,
      address: b.barbershop.address,
      imageUrl: b.barbershop.imageUrl,
      phones: b.barbershop.phones,
    },
    service: {
      id: b.service.id,
      name: b.service.name,
      price: Number(b.service.price),
    },
    review: b.review
      ? {
          id: b.review.id,
          rating: b.review.rating,
        }
      : null,
  };
}

export default async function BookingsPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="flex flex-1 flex-col">
        <Header user={null} activeRoute="/bookings" />

        <main className="flex flex-1 flex-col gap-[24px] px-[20px] pt-[24px] pb-[48px]">
          <h1 className="text-[20px] font-bold leading-[1.2] text-white">
            Agendamentos
          </h1>

          <div className="flex flex-col items-center gap-[16px] rounded-[10px] border border-[#26272B] bg-[#1A1B1F] p-[24px] text-center">
            <p className="text-[14px] leading-[1.4] text-[#838896]">
              Faça login para visualizar seus agendamentos confirmados e
              finalizados.
            </p>
            <LoginPromptButton />
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  const now = new Date();
  const [confirmedBookings, finishedBookings] = await Promise.all([
    prisma.booking.findMany({
      where: {
        userId: user.id,
        date: { gte: now },
      },
      include: {
        barbershop: true,
        service: true,
        review: true,
      },
      orderBy: { date: "asc" },
    }),
    prisma.booking.findMany({
      where: {
        userId: user.id,
        date: { lt: now },
      },
      include: {
        barbershop: true,
        service: true,
        review: true,
      },
      orderBy: { date: "desc" },
    }),
  ]);

  const serializedConfirmed = confirmedBookings.map(serializeBooking);
  const serializedFinished = finishedBookings.map(serializeBooking);

  return (
    <div className="flex flex-1 flex-col">
      <Header user={user} activeRoute="/bookings" />

      <main className="flex flex-1 flex-col gap-[24px] px-[20px] pt-[24px] pb-[48px]">
        <h1 className="text-[20px] font-bold leading-[1.2] text-white">
          Agendamentos
        </h1>

        {serializedConfirmed.length === 0 &&
          serializedFinished.length === 0 && (
            <div className="rounded-[10px] border border-[#26272B] bg-[#1A1B1F] p-[24px] text-center">
              <p className="text-[14px] text-[#838896]">
                Você ainda não possui agendamentos.
              </p>
            </div>
          )}

        {serializedConfirmed.length > 0 && (
          <section className="flex flex-col gap-[12px]">
            <h2 className="text-[12px] font-bold uppercase leading-[1.4] text-[#838896]">
              CONFIRMADOS
            </h2>
            <div className="flex flex-col gap-[12px]">
              {serializedConfirmed.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </div>
          </section>
        )}

        {serializedFinished.length > 0 && (
          <section className="flex flex-col gap-[12px]">
            <h2 className="text-[12px] font-bold uppercase leading-[1.4] text-[#838896]">
              FINALIZADOS
            </h2>
            <div className="flex flex-col gap-[12px]">
              {serializedFinished.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
