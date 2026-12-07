"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { format, isPast } from "date-fns";
import { ptBR } from "date-fns/locale";
import { StarIcon, XIcon } from "lucide-react";
import { toast } from "sonner";
import { cancelBooking, rateBooking } from "@/actions/bookings";
import { formatCurrencyBRL } from "@/lib/constants";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { PhoneItem } from "@/components/phone-item";
import type { SerializedBooking } from "@/components/booking-card";

interface BookingDetailsSheetProps {
  booking: SerializedBooking;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BookingDetailsSheet({
  booking,
  open,
  onOpenChange,
}: BookingDetailsSheetProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [cancelConfirmOpen, setCancelConfirmOpen] = useState(false);
  const [ratingDialogOpen, setRatingDialogOpen] = useState(false);
  const [ratingSuccessOpen, setRatingSuccessOpen] = useState(false);
  const [selectedStars, setSelectedStars] = useState(5);

  const bookingDate = new Date(booking.date);
  const isFinished = isPast(bookingDate);

  function handleCancelBooking() {
    startTransition(async () => {
      try {
        await cancelBooking(booking.id);
        toast.success("Reserva cancelada com sucesso!");
        setCancelConfirmOpen(false);
        onOpenChange(false);
        router.refresh();
      } catch (err) {
        toast.error(
          err instanceof Error
            ? err.message
            : "Não foi possível cancelar a reserva.",
        );
      }
    });
  }

  function handleSubmitRating() {
    startTransition(async () => {
      try {
        await rateBooking({
          bookingId: booking.id,
          rating: selectedStars,
        });
        setRatingDialogOpen(false);
        setRatingSuccessOpen(true);
        router.refresh();
      } catch (err) {
        toast.error(
          err instanceof Error
            ? err.message
            : "Não foi possível enviar a avaliação.",
        );
      }
    });
  }

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="flex w-[370px] max-w-[94vw] flex-col gap-[24px] overflow-y-auto border-l border-[#26272B] bg-[#141518] p-0 py-[24px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-[20px]">
            <SheetTitle className="text-[18px] font-bold text-white">
              Informações da Reserva
            </SheetTitle>
            <SheetClose
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Fechar"
                  className="size-[40px] rounded-[8px] text-white hover:bg-[#26272B] hover:text-white"
                >
                  <XIcon className="size-[20px]" />
                </Button>
              }
            />
          </div>

          <div className="h-px w-full bg-[#26272B]" />

          {/* Map Card */}
          <div className="px-[20px]">
            <div className="relative flex h-[180px] w-full items-end justify-center overflow-hidden rounded-[8px] p-[16px]">
              <img
                src="/assets/map-bg.png"
                alt={`Mapa de ${booking.barbershop.name}`}
                className="absolute inset-0 size-full object-cover"
              />
              <div className="relative z-10 flex w-full items-center gap-[12px] rounded-[8px] bg-[#1A1B1F] px-[16px] py-[12px]">
                <Avatar className="size-[48px] shrink-0">
                  <AvatarImage
                    src={booking.barbershop.imageUrl}
                    alt={booking.barbershop.name}
                  />
                  <AvatarFallback className="bg-[#26272B] text-xs font-bold text-white">
                    {booking.barbershop.name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[16px] font-bold leading-[1.4] text-white">
                    {booking.barbershop.name}
                  </p>
                  <p className="truncate text-[12px] leading-[1.4] text-white">
                    {booking.barbershop.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Status + Summary */}
          <div className="flex flex-col gap-[12px] px-[20px]">
            <span
              className={`inline-flex w-fit items-center justify-center rounded-[100px] px-[8px] py-[2px] text-[12px] font-bold leading-[1.4] ${
                isFinished
                  ? "bg-[#26272B] text-[#838896]"
                  : "bg-[#221C3D] text-[#8162FF]"
              }`}
            >
              {isFinished ? "Finalizado" : "Confirmado"}
            </span>

            <div className="flex flex-col gap-[12px] rounded-[10px] border border-[#26272B] bg-[#1A1B1F] p-[12px] text-[14px] leading-[1.4]">
              <div className="flex items-center justify-between font-bold text-white">
                <span className="text-[16px]">{booking.service.name}</span>
                <span>{formatCurrencyBRL(booking.service.price)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#838896]">Data</span>
                <span className="text-white">
                  {format(bookingDate, "dd 'de' MMMM", { locale: ptBR })}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#838896]">Horário</span>
                <span className="text-white">
                  {format(bookingDate, "HH:mm")}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#838896]">Barbearia</span>
                <span className="text-white">{booking.barbershop.name}</span>
              </div>
            </div>
          </div>

          {/* Phones */}
          <div className="flex flex-col gap-[12px] px-[20px]">
            {booking.barbershop.phones.map((phone) => (
              <PhoneItem key={phone} phone={phone} />
            ))}
          </div>

          {/* Actions */}
          <div className="mt-auto flex gap-[12px] px-[20px]">
            <Button
              type="button"
              onClick={() => onOpenChange(false)}
              className="h-[38px] flex-1 rounded-[10px] bg-[#26272B] text-[14px] font-bold text-white hover:bg-[#26272B]/80"
            >
              Voltar
            </Button>

            {!isFinished ? (
              <Button
                type="button"
                onClick={() => setCancelConfirmOpen(true)}
                className="h-[38px] flex-1 rounded-[10px] bg-[#EF4444] text-[14px] font-bold text-white hover:bg-[#EF4444]/90"
              >
                Cancelar Reserva
              </Button>
            ) : booking.review ? (
              <Button
                type="button"
                disabled
                className="h-[38px] flex-1 rounded-[10px] bg-[#221C3D] text-[14px] font-bold text-[#8162FF] opacity-100"
              >
                Avaliado ({booking.review.rating},0 ★)
              </Button>
            ) : (
              <Button
                type="button"
                onClick={() => setRatingDialogOpen(true)}
                className="h-[38px] flex-1 rounded-[10px] bg-[#8162FF] text-[14px] font-bold text-white hover:bg-[#8162FF]/90"
              >
                Avaliar
              </Button>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Cancel Confirmation Dialog */}
      <AlertDialog
        open={cancelConfirmOpen}
        onOpenChange={setCancelConfirmOpen}
      >
        <AlertDialogContent className="w-[318px] max-w-[calc(100%-2rem)] gap-[20px] rounded-[10px] border border-[#26272B] bg-[#141518] p-[20px] ring-0">
          <AlertDialogHeader className="items-center gap-[8px] text-center sm:place-items-center sm:text-center">
            <AlertDialogTitle className="text-[16px] font-bold leading-[1.4] text-white">
              Cancelar Reserva
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[14px] leading-[1.4] text-[#838896]">
              Tem certeza que deseja cancelar esse agendamento?
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="flex w-full gap-[10px]">
            <Button
              type="button"
              disabled={isPending}
              onClick={() => setCancelConfirmOpen(false)}
              className="h-[38px] flex-1 rounded-[10px] bg-[#26272B] text-[14px] font-bold text-white hover:bg-[#26272B]/80"
            >
              Voltar
            </Button>
            <Button
              type="button"
              disabled={isPending}
              onClick={handleCancelBooking}
              className="h-[38px] flex-1 rounded-[10px] bg-[#EF4444] text-[14px] font-bold text-white hover:bg-[#EF4444]/90"
            >
              {isPending ? "Cancelando..." : "Confirmar"}
            </Button>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      {/* Rate Barbershop Dialog */}
      <Dialog open={ratingDialogOpen} onOpenChange={setRatingDialogOpen}>
        <DialogContent
          showCloseButton={false}
          className="w-[318px] max-w-[calc(100%-2rem)] gap-[20px] rounded-[10px] border border-[#26272B] bg-[#141518] p-[20px] ring-0"
        >
          <DialogHeader className="items-center gap-[8px] text-center">
            <DialogTitle className="text-[16px] font-bold leading-[1.4] text-white">
              Avalie a barbearia
            </DialogTitle>
            <DialogDescription className="text-[14px] leading-[1.4] text-[#838896]">
              Toque nas estrelas para avaliar sua experiência em{" "}
              <span className="font-bold text-white">
                {booking.barbershop.name}
              </span>
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center justify-center gap-[10px]">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`Avaliar com ${star} estrelas`}
                onClick={() => setSelectedStars(star)}
                className="p-1 transition-transform hover:scale-110"
              >
                <StarIcon
                  className={`size-[28px] ${
                    star <= selectedStars
                      ? "fill-[#8162FF] text-[#8162FF]"
                      : "text-[#838896]"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex w-full gap-[10px]">
            <Button
              type="button"
              disabled={isPending}
              onClick={() => setRatingDialogOpen(false)}
              className="h-[38px] flex-1 rounded-[10px] bg-[#26272B] text-[14px] font-bold text-white hover:bg-[#26272B]/80"
            >
              Cancelar
            </Button>
            <Button
              type="button"
              disabled={isPending}
              onClick={handleSubmitRating}
              className="h-[38px] flex-1 rounded-[10px] bg-[#8162FF] text-[14px] font-bold text-white hover:bg-[#8162FF]/90"
            >
              {isPending ? "Enviando..." : "Confirmar"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Rating Success Dialog */}
      <Dialog open={ratingSuccessOpen} onOpenChange={setRatingSuccessOpen}>
        <DialogContent
          showCloseButton={false}
          className="w-[246px] max-w-[calc(100%-2rem)] items-center gap-[20px] rounded-[10px] border border-[#26272B] bg-[#141518] p-[20px] ring-0"
        >
          <img
            src="/assets/icon-check-circle.svg"
            alt="Sucesso"
            className="size-[72px]"
          />
          <DialogHeader className="items-center gap-[8px] text-center">
            <DialogTitle className="text-[16px] font-bold leading-[1.4] text-white">
              Avaliação Efetuada!
            </DialogTitle>
            <DialogDescription className="text-[14px] leading-[1.4] text-[#838896]">
              Sua avaliação foi salva com sucesso.
            </DialogDescription>
          </DialogHeader>
          <Button
            type="button"
            onClick={() => {
              setRatingSuccessOpen(false);
              onOpenChange(false);
            }}
            className="h-[38px] w-full rounded-[10px] bg-[#26272B] text-[14px] font-bold text-white hover:bg-[#26272B]/80"
          >
            Confirmar
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
