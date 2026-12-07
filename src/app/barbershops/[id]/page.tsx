import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeftIcon, MapPinIcon, MenuIcon, StarIcon } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { formatRating } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/footer";
import { PhoneItem } from "@/components/phone-item";
import { ServiceItem } from "@/components/service-item";
import { SidebarSheet } from "@/components/sidebar-sheet";

export const dynamic = "force-dynamic";

interface BarbershopPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function BarbershopPage({ params }: BarbershopPageProps) {
  const { id } = await params;

  const [user, barbershop] = await Promise.all([
    getCurrentUser(),
    prisma.barbershop.findUnique({
      where: { id },
      include: {
        services: {
          orderBy: { price: "desc" },
        },
      },
    }),
  ]);

  if (!barbershop) {
    notFound();
  }

  return (
    <div className="flex flex-1 flex-col">
      {/* Banner Header */}
      <div className="relative h-[250px] w-full overflow-hidden">
        <img
          src={barbershop.imageUrl}
          alt={barbershop.name}
          className="size-full object-cover"
        />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-[20px] py-[24px]">
          <Link
            href="/"
            aria-label="Voltar"
            className="flex size-[40px] items-center justify-center rounded-[8px] bg-[#141518] text-white transition-colors hover:bg-[#26272B]"
          >
            <ChevronLeftIcon className="size-[20px]" />
          </Link>

          <SidebarSheet
            user={user}
            trigger={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Abrir menu"
                className="size-[40px] rounded-[8px] bg-[#141518] text-white hover:bg-[#26272B] hover:text-white"
              >
                <MenuIcon className="size-[20px]" />
              </Button>
            }
          />
        </div>
      </div>

      {/* Info */}
      <section className="flex flex-col gap-[12px] border-b border-[#26272B] px-[20px] pt-[12px] pb-[24px]">
        <h1 className="text-[20px] font-bold leading-[1.2] text-white">
          {barbershop.name}
        </h1>
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center gap-[8px]">
            <MapPinIcon className="size-[16px] shrink-0 text-[#8162FF]" />
            <p className="text-[14px] leading-[1.4] text-white">
              {barbershop.address}
            </p>
          </div>
          <div className="flex items-center gap-[8px]">
            <StarIcon className="size-[16px] shrink-0 fill-[#8162FF] text-[#8162FF]" />
            <p className="text-[14px] leading-[1.4] text-white">
              {formatRating(barbershop.rating)} ({barbershop.ratingsCount}{" "}
              avaliações)
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="flex flex-col gap-[12px] border-b border-[#26272B] px-[20px] py-[24px]">
        <h2 className="text-[12px] font-bold uppercase leading-[1.4] text-[#838896]">
          SOBRE NÓS
        </h2>
        <p className="text-[14px] leading-[1.4] text-white">
          {barbershop.description}
        </p>
      </section>

      {/* Services */}
      <section className="flex flex-col gap-[12px] border-b border-[#26272B] px-[20px] py-[24px]">
        <h2 className="text-[12px] font-bold uppercase leading-[1.4] text-[#838896]">
          SERVIÇOS
        </h2>
        <div className="flex flex-col gap-[12px]">
          {barbershop.services.map((service) => (
            <ServiceItem
              key={service.id}
              service={{
                id: service.id,
                name: service.name,
                description: service.description,
                imageUrl: service.imageUrl,
                price: Number(service.price),
              }}
              barbershop={{
                id: barbershop.id,
                name: barbershop.name,
              }}
              isAuthenticated={Boolean(user)}
            />
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="flex flex-col gap-[12px] px-[20px] pt-[24px] pb-[48px]">
        <h2 className="text-[12px] font-bold uppercase leading-[1.4] text-[#838896]">
          CONTATO
        </h2>
        <div className="flex flex-col gap-[12px]">
          {barbershop.phones.map((phone) => (
            <PhoneItem key={phone} phone={phone} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
