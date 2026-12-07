import Link from "next/link";
import { SidebarSheet, type SessionUser } from "@/components/sidebar-sheet";

interface HeaderProps {
  user: SessionUser | null;
  activeRoute?: string;
}

export function Header({ user, activeRoute }: HeaderProps) {
  return (
    <header className="flex w-full items-center justify-between border-b border-[#26272B] bg-[#141518] px-[20px] py-[24px]">
      <Link
        href="/"
        aria-label="Barber App Home"
        className="flex items-center gap-[8px] shrink-0"
      >
        <img
          src="/assets/logo-scissor.svg"
          alt=""
          className="h-[22px] w-auto object-contain"
        />
        <span className="text-[18px] font-bold tracking-tight text-white">
          BARBER <span className="text-[#8162FF]">APP</span>
        </span>
      </Link>

      <SidebarSheet user={user} activeRoute={activeRoute} />
    </header>
  );
}
