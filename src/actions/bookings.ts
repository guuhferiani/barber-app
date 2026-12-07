"use server";

import { endOfDay, startOfDay } from "date-fns";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function getDayBookings(barbershopId: string, dateIso: string) {
  const date = new Date(dateIso);
  if (Number.isNaN(date.getTime())) {
    return [];
  }

  const bookings = await prisma.booking.findMany({
    where: {
      barbershopId,
      date: {
        gte: startOfDay(date),
        lte: endOfDay(date),
      },
    },
    select: {
      date: true,
    },
  });

  return bookings.map((b) => b.date.toISOString());
}

export async function createBooking({
  barbershopId,
  serviceId,
  dateIso,
}: {
  barbershopId: string;
  serviceId: string;
  dateIso: string;
}) {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Você precisa fazer login para agendar um horário.");
  }

  const bookingDate = new Date(dateIso);
  if (Number.isNaN(bookingDate.getTime())) {
    throw new Error("Data inválida.");
  }

  const existing = await prisma.booking.findFirst({
    where: {
      barbershopId,
      date: bookingDate,
    },
  });

  if (existing) {
    throw new Error("Este horário já foi reservado. Escolha outro horário.");
  }

  const booking = await prisma.booking.create({
    data: {
      userId: user.id,
      barbershopId,
      serviceId,
      date: bookingDate,
    },
  });

  revalidatePath("/");
  revalidatePath("/bookings");
  revalidatePath(`/barbershops/${barbershopId}`);

  return { id: booking.id };
}

export async function cancelBooking(bookingId: string) {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Você precisa estar logado para cancelar.");
  }

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
  });

  if (!booking || booking.userId !== user.id) {
    throw new Error("Agendamento não encontrado.");
  }

  await prisma.booking.delete({
    where: { id: bookingId },
  });

  revalidatePath("/");
  revalidatePath("/bookings");
  revalidatePath(`/barbershops/${booking.barbershopId}`);
}

export async function rateBooking({
  bookingId,
  rating,
  comment,
}: {
  bookingId: string;
  rating: number;
  comment?: string;
}) {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Você precisa estar logado para avaliar.");
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("Selecione uma nota entre 1 e 5 estrelas.");
  }

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      review: true,
      barbershop: true,
    },
  });

  if (!booking || booking.userId !== user.id) {
    throw new Error("Agendamento não encontrado.");
  }

  if (booking.review) {
    throw new Error("Este agendamento já foi avaliado.");
  }

  const currentCount = booking.barbershop.ratingsCount;
  const currentRating = booking.barbershop.rating;
  const newCount = currentCount + 1;
  const newRating = Number(
    ((currentRating * currentCount + rating) / newCount).toFixed(1),
  );

  await prisma.$transaction([
    prisma.review.create({
      data: {
        rating,
        comment: comment?.trim() || null,
        userId: user.id,
        barbershopId: booking.barbershopId,
        bookingId: booking.id,
      },
    }),
    prisma.barbershop.update({
      where: { id: booking.barbershopId },
      data: {
        rating: newRating,
        ratingsCount: newCount,
      },
    }),
  ]);

  revalidatePath("/");
  revalidatePath("/bookings");
  revalidatePath(`/barbershops/${booking.barbershopId}`);
}
