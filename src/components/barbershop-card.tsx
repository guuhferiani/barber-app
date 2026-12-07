import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { formatRating } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface BarbershopCardData {
  id: string;
  name: string;
  address: string;
  imageUrl: string;
  rating: number;
}

interface BarbershopCardProps {
  barbershop: BarbershopCardData;
  fullWidth?: boolean;
}

export function BarbershopCard({
  barbershop,
  fullWidth = false,
}: BarbershopCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-[16px] border border-[#26272B] bg-[#1A1B1F]",
        fullWidth ? "w-full" : "w-[167px] shrink-0",
      )}
    >
      <div className="px-[4px] pt-[4px] pb-[8px]">
        <div className="relative h-[159px] w-full overflow-hidden rounded-[16px]">
          <img
            src={barbershop.imageUrl}
            alt={barbershop.name}
            className="size-full object-cover"
          />
          <div className="absolute top-[4px] left-[4px] flex items-center gap-[4px] rounded-[16px] bg-[#221C3D]/70 px-[10px] py-[4px] backdrop-blur-[3px]">
            <img src="/assets/icon-star.svg" alt="" className="size-[12px]" />
            <span className="text-[12px] font-bold leading-[1.4] text-white">
              {formatRating(barbershop.rating)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-[12px] px-[12px] pb-[12px]">
        <div className="flex flex-col gap-[4px]">
          <h3 className="truncate text-[16px] font-bold leading-[1.4] text-white">
            {barbershop.name}
          </h3>
          <p className="line-clamp-2 min-h-[34px] text-[12px] leading-[1.4] text-[#838896]">
            {barbershop.address}
          </p>
        </div>

        <Link
          href={`/barbershops/${barbershop.id}`}
          className={cn(
            buttonVariants({ variant: "secondary" }),
            "h-[36px] w-full rounded-[10px] bg-[#26272B] text-[14px] font-bold text-white hover:bg-[#8162FF]",
          )}
        >
          Reservar
        </Link>
      </div>
    </div>
  );
}
