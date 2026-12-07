"use client";

import { useState } from "react";
import { format, isPast } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BookingDetailsSheet } from "@/components/booking-details-sheet";

export interface SerializedBooking {
  id: string;
  date: string;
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
    price: number;
  };
  review: {
    id: string;
    rating: number;
  } | null;
}

interface BookingCardProps {
  booking: SerializedBooking;
}

export function BookingCard({ booking }: BookingCardProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  const bookingDate = new Date(booking.date);
  const isFinished = isPast(bookingDate);
  const monthLabel = format(bookingDate, "MMMM", { locale: ptBR });
  const capitalizedMonth =
    monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1);

  return (
    <>
      <button
        type="button"
        onClick={() => setDetailsOpen(true)}
        className="flex w-full items-center justify-between rounded-[10px] border border-[#26272B] bg-[#1A1B1F] text-left transition-colors hover:border-[#8162FF]/60"
      >
        <div className="flex flex-1 flex-col justify-center gap-[12px] p-[12px]">
          <span
            className={`inline-flex w-fit items-center justify-center rounded-[100px] px-[8px] py-[2px] text-[12px] font-bold leading-[1.4] ${
              isFinished
                ? "bg-[#26272B] text-[#838896]"
                : "bg-[#221C3D] text-[#8162FF]"
            }`}
          >
            {isFinished ? "Finalizado" : "Confirmado"}
          </span>

          <div className="flex flex-col gap-[8px]">
            <p className="text-[16px] font-bold leading-[1.4] text-white">
              {booking.service.name}
            </p>
            <div className="flex items-center gap-[8px]">
              <Avatar className="size-[24px]">
                <AvatarImage
                  src={booking.barbershop.imageUrl}
                  alt={booking.barbershop.name}
                />
                <AvatarFallback className="bg-[#26272B] text-[10px] text-white">
                  {booking.barbershop.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="text-[14px] leading-[1.4] text-white">
                {booking.barbershop.name}
              </span>
            </div>
          </div>
        </div>

        <div className="flex w-[106px] shrink-0 flex-col items-center justify-center self-stretch border-l border-[#26272B] px-[16px] py-[12px] text-white">
          <span className="text-[12px] leading-[1.4]">{capitalizedMonth}</span>
          <span className="text-[24px] leading-[1.2]">
            {format(bookingDate, "dd")}
          </span>
          <span className="text-[12px] leading-[1.4]">
            {format(bookingDate, "HH:mm")}
          </span>
        </div>
      </button>

      <BookingDetailsSheet
        booking={booking}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />
    </>
  );
}
