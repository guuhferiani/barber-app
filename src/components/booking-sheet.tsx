"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { format, isSameDay, set, startOfToday } from "date-fns";
import { ptBR } from "date-fns/locale";
import { XIcon } from "lucide-react";
import { toast } from "sonner";
import { createBooking, getDayBookings } from "@/actions/bookings";
import { formatCurrencyBRL, TIME_SLOTS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { DragScroll } from "@/components/drag-scroll";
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

interface BookingSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  barbershop: {
    id: string;
    name: string;
  };
  service: {
    id: string;
    name: string;
    price: number;
  };
}

export function BookingSheet({
  open,
  onOpenChange,
  barbershop,
  service,
}: BookingSheetProps) {
  const router = useRouter();
  const [selectedDay, setSelectedDay] = useState<Date | undefined>(() =>
    startOfToday(),
  );
  const [selectedTime, setSelectedTime] = useState<string | undefined>(
    undefined,
  );
  const [bookedSlotsIso, setBookedSlotsIso] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!open || !selectedDay) return;
    let active = true;

    async function loadDayBookings() {
      if (!selectedDay) return;
      setLoadingSlots(true);
      try {
        const list = await getDayBookings(
          barbershop.id,
          selectedDay.toISOString(),
        );
        if (active) {
          setBookedSlotsIso(list);
        }
      } catch {
        if (active) setBookedSlotsIso([]);
      } finally {
        if (active) setLoadingSlots(false);
      }
    }

    loadDayBookings();
    return () => {
      active = false;
    };
  }, [open, selectedDay, barbershop.id]);

  const availableTimeSlots = useMemo(() => {
    if (!selectedDay) return [];
    const now = new Date();
    const isToday = isSameDay(selectedDay, now);

    return TIME_SLOTS.filter((time) => {
      const [hourStr, minuteStr] = time.split(":");
      const hour = Number(hourStr);
      const minute = Number(minuteStr);

      if (isToday) {
        const slotDate = set(selectedDay, {
          hours: hour,
          minutes: minute,
          seconds: 0,
          milliseconds: 0,
        });
        if (slotDate <= now) return false;
      }

      const isOccupied = bookedSlotsIso.some((iso) => {
        const d = new Date(iso);
        return d.getHours() === hour && d.getMinutes() === minute;
      });
      return !isOccupied;
    });
  }, [selectedDay, bookedSlotsIso]);

  const selectedDateTime = useMemo(() => {
    if (!selectedDay || !selectedTime) return null;
    const [hourStr, minuteStr] = selectedTime.split(":");
    return set(selectedDay, {
      hours: Number(hourStr),
      minutes: Number(minuteStr),
      seconds: 0,
      milliseconds: 0,
    });
  }, [selectedDay, selectedTime]);

  function handleDaySelect(day: Date | undefined) {
    setSelectedDay(day);
    setSelectedTime(undefined);
  }

  function handleConfirmBooking() {
    if (!selectedDateTime) return;
    startTransition(async () => {
      try {
        await createBooking({
          barbershopId: barbershop.id,
          serviceId: service.id,
          dateIso: selectedDateTime.toISOString(),
        });
        onOpenChange(false);
        setSelectedTime(undefined);
        setSuccessOpen(true);
        router.refresh();
      } catch (err) {
        toast.error(
          err instanceof Error
            ? err.message
            : "Não foi possível realizar a reserva.",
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
          className="flex w-[370px] max-w-[94vw] flex-col gap-0 overflow-y-auto border-l border-[#26272B] bg-[#141518] p-0 py-[24px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-[20px] pb-[20px]">
            <SheetTitle className="text-[18px] font-bold text-white">
              Fazer Reserva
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

          {/* Calendar */}
          <div className="flex justify-center border-b border-[#26272B] px-[12px] py-[16px]">
            <Calendar
              mode="single"
              selected={selectedDay}
              onSelect={handleDaySelect}
              locale={ptBR}
              disabled={{ before: startOfToday() }}
              className="w-full bg-transparent p-0 [--cell-size:2.4rem]"
              classNames={{
                month_caption:
                  "flex h-9 w-full items-center justify-between px-1 mb-2",
                caption_label: "text-[16px] font-bold capitalize text-white",
                nav: "flex items-center gap-2",
                button_previous:
                  "size-[28px] rounded-[8px] border border-[#26272B] bg-transparent p-0 text-white hover:bg-[#26272B]",
                button_next:
                  "size-[28px] rounded-[8px] bg-[#26272B] p-0 text-white hover:bg-[#8162FF]",
                weekday:
                  "flex-1 text-[12.8px] font-normal text-[#838896] capitalize",
                today: "bg-[#221C3D] text-[#8162FF] rounded-[6px]",
              }}
            />
          </div>

          {/* Time Slots */}
          <div className="border-b border-[#26272B] px-[20px] py-[20px]">
            {loadingSlots ? (
              <p className="text-[13px] text-[#838896]">
                Carregando horários...
              </p>
            ) : availableTimeSlots.length > 0 ? (
              <DragScroll className="gap-[12px] pb-1">
                {availableTimeSlots.map((time) => {
                  const isSelected = selectedTime === time;
                  return (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`shrink-0 rounded-[50px] px-[16px] py-[8px] text-[14px] leading-[1.4] transition-colors ${
                        isSelected
                          ? "bg-[#8162FF] font-bold text-white"
                          : "border border-[#26272B] bg-transparent text-white hover:border-[#8162FF]/70"
                      }`}
                    >
                      {time}
                    </button>
                  );
                })}
              </DragScroll>
            ) : (
              <p className="text-[13px] text-[#838896]">
                Nenhum horário disponível para esta data.
              </p>
            )}
          </div>

          {/* Summary */}
          {selectedDateTime && (
            <div className="px-[20px] pt-[20px]">
              <div className="flex flex-col gap-[12px] rounded-[10px] border border-[#26272B] bg-[#1A1B1F] p-[12px] text-[14px] leading-[1.4]">
                <div className="flex items-center justify-between font-bold text-white">
                  <span className="text-[16px]">{service.name}</span>
                  <span>{formatCurrencyBRL(service.price)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#838896]">Data</span>
                  <span className="text-white">
                    {format(selectedDateTime, "dd 'de' MMMM", { locale: ptBR })}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#838896]">Horário</span>
                  <span className="text-white">{selectedTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#838896]">Barbearia</span>
                  <span className="text-white">{barbershop.name}</span>
                </div>
              </div>
            </div>
          )}

          {/* Confirm Button */}
          <div className="mt-auto px-[20px] pt-[24px]">
            <Button
              type="button"
              disabled={!selectedDateTime || isPending}
              onClick={handleConfirmBooking}
              className="h-[40px] w-full rounded-[10px] bg-[#8162FF] text-[14px] font-bold text-white hover:bg-[#8162FF]/90 disabled:opacity-50"
            >
              {isPending ? "Confirmando..." : "Confirmar"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Reserva Efetuada Dialog */}
      <Dialog open={successOpen} onOpenChange={setSuccessOpen}>
        <DialogContent
          showCloseButton={false}
          className="w-[246px] max-w-[calc(100%-2rem)] items-center gap-[20px] rounded-[10px] border border-[#26272B] bg-[#141518] p-[20px] ring-0"
        >
          <img
            src="/assets/icon-check-circle.svg"
            alt="Reserva efetuada"
            className="size-[72px]"
          />
          <DialogHeader className="items-center gap-[8px] text-center">
            <DialogTitle className="text-[16px] font-bold leading-[1.4] text-white">
              Reserva Efetuada!
            </DialogTitle>
            <DialogDescription className="text-[14px] leading-[1.4] text-[#838896]">
              Sua reserva foi agendada com sucesso.
            </DialogDescription>
          </DialogHeader>
          <Button
            type="button"
            onClick={() => setSuccessOpen(false)}
            className="h-[38px] w-full rounded-[10px] bg-[#26272B] text-[14px] font-bold text-white hover:bg-[#26272B]/80"
          >
            Confirmar
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
