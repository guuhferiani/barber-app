"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarIcon, HomeIcon, LogInIcon, LogOutIcon, MenuIcon, XIcon } from "lucide-react";
import { QUICK_SEARCH_CATEGORIES } from "@/lib/constants";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LoginDialog } from "@/components/login-dialog";
import { LogoutDialog } from "@/components/logout-dialog";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
}

interface SidebarSheetProps {
  user: SessionUser | null;
  activeRoute?: string;
  trigger?: React.ReactElement;
}

export function SidebarSheet({ user, activeRoute, trigger }: SidebarSheetProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const defaultTrigger = (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Abrir menu"
      className="size-[40px] rounded-[8px] bg-[#141518] text-white hover:bg-[#26272B] hover:text-white"
    >
      <MenuIcon className="size-[20px]" />
    </Button>
  );

  return (
    <>
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetTrigger render={trigger ?? defaultTrigger} />

        <SheetContent
          side="right"
          showCloseButton={false}
          className="flex w-[350px] max-w-[90vw] flex-col gap-[16px] overflow-y-auto border-l border-[#26272B] bg-[#141518] p-0 py-[20px]"
        >
          {/* Sheet Header */}
          <div className="flex items-center justify-between px-[20px]">
            <SheetTitle className="text-[18px] font-bold leading-[1.4] text-white">
              Menu
            </SheetTitle>
            <SheetClose
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Fechar menu"
                  className="size-[40px] rounded-[8px] text-white hover:bg-[#26272B] hover:text-white"
                >
                  <XIcon className="size-[20px]" />
                </Button>
              }
            />
          </div>

          {/* User Section */}
          {user ? (
            <div className="flex items-center gap-[12px] px-[20px]">
              <Avatar className="size-[48px] border-2 border-[#8162FF]">
                <AvatarImage
                  src={user.image || "/assets/user-avatar.png"}
                  alt={user.name}
                />
                <AvatarFallback className="bg-[#221C3D] text-sm font-bold text-white">
                  {user.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <p className="text-[16px] font-bold leading-[1.4] text-white">
                  {user.name}
                </p>
                <p className="text-[12px] leading-[1.4] text-[#838896]">
                  {user.email}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between px-[20px]">
              <p className="text-[18px] font-bold leading-[1.4] text-white">
                Olá. Faça seu login!
              </p>
              <Button
                type="button"
                size="icon"
                aria-label="Fazer login"
                onClick={() => setLoginOpen(true)}
                className="size-[40px] rounded-[10px] bg-[#8162FF] text-white hover:bg-[#8162FF]/90"
              >
                <LogInIcon className="size-[20px]" />
              </Button>
            </div>
          )}

          <div className="h-px w-full bg-[#26272B]" />

          {/* Primary Navigation */}
          <nav className="flex flex-col gap-[4px] px-[20px]">
            <Link
              href="/"
              onClick={() => setSheetOpen(false)}
              className={`flex items-center gap-[12px] rounded-[10px] px-[16px] py-[12px] text-[14px] transition-colors ${
                activeRoute === "/"
                  ? "bg-[#8162FF] font-bold text-white"
                  : "text-white hover:bg-[#1A1B1F]"
              }`}
            >
              <HomeIcon className="size-[16px]" />
              <span>Início</span>
            </Link>
            <Link
              href="/bookings"
              onClick={() => setSheetOpen(false)}
              className={`flex items-center gap-[12px] rounded-[10px] px-[16px] py-[12px] text-[14px] transition-colors ${
                activeRoute === "/bookings"
                  ? "bg-[#8162FF] font-bold text-white"
                  : "text-white hover:bg-[#1A1B1F]"
              }`}
            >
              <CalendarIcon className="size-[16px]" />
              <span>Agendamentos</span>
            </Link>
          </nav>

          <div className="h-px w-full bg-[#26272B]" />

          {/* Categories */}
          <div className="flex flex-col gap-[4px] px-[20px]">
            {QUICK_SEARCH_CATEGORIES.map((category) => (
              <Link
                key={category.title}
                href={`/barbershops?category=${encodeURIComponent(category.title)}`}
                onClick={() => setSheetOpen(false)}
                className="flex items-center gap-[12px] rounded-[10px] px-[16px] py-[12px] text-[14px] text-white transition-colors hover:bg-[#1A1B1F]"
              >
                <img
                  src={category.icon}
                  alt={category.title}
                  className="size-[16px] shrink-0 object-contain"
                />
                <span>{category.title}</span>
              </Link>
            ))}
          </div>

          {/* Logout */}
          {user && (
            <>
              <div className="h-px w-full bg-[#26272B]" />
              <div className="px-[20px]">
                <button
                  type="button"
                  onClick={() => setLogoutOpen(true)}
                  className="flex w-full items-center gap-[12px] rounded-[10px] px-[16px] py-[12px] text-[14px] text-white transition-colors hover:bg-[#1A1B1F]"
                >
                  <LogOutIcon className="size-[16px]" />
                  <span>Sair da conta</span>
                </button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
      <LogoutDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        onSuccess={() => setSheetOpen(false)}
      />
    </>
  );
}
