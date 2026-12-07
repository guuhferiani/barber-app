import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BarbershopCard } from "@/components/barbershop-card";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SearchBar } from "@/components/search-bar";

export const dynamic = "force-dynamic";

interface BarbershopsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
  }>;
}

export default async function BarbershopsPage({
  searchParams,
}: BarbershopsPageProps) {
  const user = await getCurrentUser();
  const resolvedParams = await searchParams;
  const search = resolvedParams.search?.trim() || "";
  const category = resolvedParams.category?.trim() || "";

  const filters = [];
  if (search) {
    filters.push({
      name: {
        contains: search,
        mode: "insensitive" as const,
      },
    });
    filters.push({
      services: {
        some: {
          name: {
            contains: search,
            mode: "insensitive" as const,
          },
        },
      },
    });
  }

  if (category) {
    filters.push({
      services: {
        some: {
          category: {
            equals: category,
            mode: "insensitive" as const,
          },
        },
      },
    });
  }

  const barbershops = await prisma.barbershop.findMany({
    where: filters.length > 0 ? { OR: filters } : undefined,
    orderBy: { createdAt: "asc" },
  });

  const queryLabel = search || category;

  return (
    <div className="flex flex-1 flex-col">
      <Header user={user} />

      <main className="flex flex-1 flex-col gap-[24px] px-[20px] pt-[24px] pb-[48px]">
        <SearchBar defaultValue={search} />

        <div className="flex flex-col gap-[12px]">
          <h1 className="text-[12px] font-bold uppercase leading-[1.4] text-[#838896]">
            {queryLabel
              ? `Resultados para "${queryLabel}"`
              : "Todas as barbearias"}
          </h1>

          {barbershops.length > 0 ? (
            <div className="grid grid-cols-2 gap-[16px]">
              {barbershops.map((barbershop) => (
                <BarbershopCard
                  key={barbershop.id}
                  barbershop={barbershop}
                  fullWidth
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-[10px] border border-[#26272B] bg-[#1A1B1F] p-[24px] text-center">
              <p className="text-[14px] text-[#838896]">
                Nenhuma barbearia encontrada para &ldquo;{queryLabel}&rdquo;.
              </p>
              <Link
                href="/barbershops"
                className="text-[14px] font-bold text-[#8162FF] hover:underline"
              >
                Ver todas as barbearias
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
