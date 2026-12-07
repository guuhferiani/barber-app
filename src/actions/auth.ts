"use server";

import { revalidatePath } from "next/cache";
import { clearSessionCookie, setSessionCookie } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function signInWithGoogleDemo(custom?: {
  name?: string;
  email?: string;
}) {
  const email = custom?.email?.trim().toLowerCase() || "feriani@gfbarber.com";
  const name = custom?.name?.trim() || "Feriani";

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      name,
    },
    create: {
      name,
      email,
      image: "/assets/user-avatar.png",
    },
  });

  await setSessionCookie(user.id);
  revalidatePath("/");
  revalidatePath("/bookings");
  revalidatePath("/barbershops");

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    image: user.image,
  };
}

export async function signOutAction() {
  await clearSessionCookie();
  revalidatePath("/");
  revalidatePath("/bookings");
  revalidatePath("/barbershops");
}
