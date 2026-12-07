import Link from "next/link";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { getCurrentUser } from "@/lib/auth";
import { QUICK_SEARCH_CATEGORIES } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { BarbershopCard } from "@/components/barbershop-card";
import { BookingCard, type SerializedBooking } from "@/components/booking-card";
import { DragScroll } from "@/components/drag-scroll";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SearchBar } from "@/components/search-bar";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const user = await getCurrentUser();
  const now = new Date();

  const [barbershops, popularBarbershops, confirmedBookings] = await Promise.all(
    [
      prisma.barbershop.findMany({
        orderBy: { createdAt: "asc" },
      }),
      prisma.barbershop.findMany({
        orderBy: { name: "desc" },
      }),
      user
        ? prisma.booking.findMany({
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
          })
        : Promise.resolve([]),
    ],
  );

  const serializedBookings: SerializedBooking[] = confirmedBookings.map((b) => ({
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
  }));

  const rawDate = format(now, "EEEE, d 'de' MMMM", { locale: ptBR });
  const formattedDate = rawDate.charAt(0).toUpperCase() + rawDate.slice(1);

  return (
    <div className="flex flex-1 flex-col">
      <Header user={user} activeRoute="/" />

      <main className="flex flex-1 flex-col pb-[48px]">
        {/* Greeting */}
        <section className="flex flex-col gap-[4px] px-[20px] py-[24px] text-white">
          <h1 className="text-[20px] leading-[1.2]">
            {user ? (
              <>
                Olá, <span className="font-bold">{user.name}!</span>
              </>
            ) : (
              <>
                Olá, <span className="font-bold">faça seu login!</span>
              </>
            )}
          </h1>
          <p className="text-[14px] leading-[1.4] text-white">{formattedDate}</p>
        </section>

        {/* Search */}
        <section className="px-[20px]">
          <SearchBar />
        </section>

        {/* Quick Categories */}
        <DragScroll className="gap-[12px] px-[20px] pt-[24px]">
          {QUICK_SEARCH_CATEGORIES.map((category) => (
            <Link
              key={category.title}
              href={`/barbershops?category=${encodeURIComponent(category.title)}`}
              draggable={false}
              className="flex shrink-0 items-center gap-[10px] rounded-[10px] border border-[#26272B] bg-[#1A1B1F] px-[16px] py-[12px] text-[14px] font-bold leading-[1.4] text-white transition-colors hover:border-[#8162FF]"
            >
              <img
                src={category.icon}
                alt={category.title}
                draggable={false}
                className="size-[16px] shrink-0 object-contain"
              />
              <span>{category.title}</span>
            </Link>
          ))}
        </DragScroll>

        {/* Hero Banner */}
        <section className="px-[20px] pt-[24px]">
          <div className="relative h-[150px] w-full overflow-hidden rounded-[10px] bg-[#221C3D]">
            <div className="relative z-10 flex h-full flex-col justify-center pl-[27px] text-white">
              <p className="text-[22px] font-bold leading-[1.05]">Agende</p>
              <p className="text-[22px] font-bold leading-[1.05]">
                nos melhores
              </p>
              <p className="mt-[2px] text-[14px] font-light leading-[1.2]">
                com Barber App
              </p>
            </div>

            <div className="pointer-events-none absolute top-[-44px] left-[165px] size-[240px]">
              <img
                src="/assets/banner-bg.svg"
                alt=""
                className="absolute inset-[10.11%_9.22%_14.71%_10.11%]"
              />
              <img
                src="/assets/banner-window.svg"
                alt=""
                className="absolute inset-[8.78%_9.81%_37.42%_9.24%]"
              />
              <img
                src="/assets/banner-stars.svg"
                alt=""
                className="absolute inset-[17.02%_15.45%_39.35%_47.64%]"
              />
              <img
                src="/assets/banner-char2.svg"
                alt=""
                className="absolute inset-[15.69%_25.74%_26.26%_18.46%]"
              />
              <img
                src="/assets/banner-char1.svg"
                alt=""
                className="absolute inset-[27.94%_20.32%_15.42%_23.38%]"
              />
              <img
                src="/assets/banner-table.svg"
                alt=""
                className="absolute inset-[84.57%_13.43%_15.43%_13.03%]"
              />
              <img
                src="/assets/banner-mirror.svg"
                alt=""
                className="absolute inset-[65.74%_12.93%_8.79%_46.64%]"
              />
            </div>
          </div>
        </section>

        {/* Upcoming Bookings */}
        {serializedBookings.length > 0 && (
          <section className="flex flex-col gap-[12px] px-[20px] pt-[24px]">
            <h2 className="text-[12px] font-bold uppercase leading-[1.4] text-[#838896]">
              AGENDAMENTOS
            </h2>
            <DragScroll className="gap-[12px]">
              {serializedBookings.map((booking) => (
                <div
                  key={booking.id}
                  className={
                    serializedBookings.length > 1
                      ? "min-w-[310px] flex-1"
                      : "w-full"
                  }
                >
                  <BookingCard booking={booking} />
                </div>
              ))}
            </DragScroll>
          </section>
        )}

        {/* Recommended */}
        <section className="flex flex-col gap-[12px] pt-[24px]">
          <h2 className="px-[20px] text-[12px] font-bold uppercase leading-[1.4] text-[#838896]">
            RECOMENDADOS
          </h2>
          <DragScroll className="gap-[16px] px-[20px]">
            {barbershops.map((barbershop) => (
              <BarbershopCard key={barbershop.id} barbershop={barbershop} />
            ))}
          </DragScroll>
        </section>

        {/* Popular */}
        <section className="flex flex-col gap-[12px] pt-[24px]">
          <h2 className="px-[20px] text-[12px] font-bold uppercase leading-[1.4] text-[#838896]">
            POPULARES
          </h2>
          <DragScroll className="gap-[16px] px-[20px]">
            {popularBarbershops.map((barbershop) => (
              <BarbershopCard key={barbershop.id} barbershop={barbershop} />
            ))}
          </DragScroll>
        </section>
      </main>

      <Footer />
    </div>
  );
}
