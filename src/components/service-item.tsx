"use client";

import { useState } from "react";
import { formatCurrencyBRL } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { BookingSheet } from "@/components/booking-sheet";
import { LoginDialog } from "@/components/login-dialog";

export interface SerializedService {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
}

interface ServiceItemProps {
  service: SerializedService;
  barbershop: {
    id: string;
    name: string;
  };
  isAuthenticated: boolean;
}

export function ServiceItem({
  service,
  barbershop,
  isAuthenticated,
}: ServiceItemProps) {
  const [bookingSheetOpen, setBookingSheetOpen] = useState(false);
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);

  function handleReserveClick() {
    if (!isAuthenticated) {
      setLoginDialogOpen(true);
      return;
    }
    setBookingSheetOpen(true);
  }

  return (
    <>
      <div className="flex w-full items-center gap-[12px] rounded-[10px] border border-[#26272B] bg-[#1A1B1F] p-[12px]">
        <div className="relative size-[110px] shrink-0 overflow-hidden rounded-[8px]">
          <img
            src={service.imageUrl}
            alt={service.name}
            className="size-full object-cover"
          />
        </div>

        <div className="flex min-h-[110px] flex-1 flex-col justify-between gap-[8px]">
          <div className="flex flex-col gap-[4px]">
            <h3 className="text-[14px] font-bold leading-[1.4] text-white">
              {service.name}
            </h3>
            <p className="line-clamp-2 text-[14px] leading-[1.4] text-[#838896]">
              {service.description}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2">
            <p className="text-[14px] font-bold leading-[1.4] text-[#8162FF]">
              {formatCurrencyBRL(service.price)}
            </p>
            <Button
              type="button"
              onClick={handleReserveClick}
              className="h-[36px] rounded-[10px] bg-[#26272B] px-[16px] py-[8px] text-[14px] font-bold text-white hover:bg-[#8162FF]"
            >
              Reservar
            </Button>
          </div>
        </div>
      </div>

      <BookingSheet
        open={bookingSheetOpen}
        onOpenChange={setBookingSheetOpen}
        barbershop={barbershop}
        service={{
          id: service.id,
          name: service.name,
          price: service.price,
        }}
      />

      <LoginDialog
        open={loginDialogOpen}
        onOpenChange={setLoginDialogOpen}
        onSuccess={() => setBookingSheetOpen(true)}
      />
    </>
  );
}
