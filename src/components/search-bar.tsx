"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  defaultValue?: string;
}

export function SearchBar({ defaultValue = "" }: SearchBarProps) {
  const router = useRouter();
  const [search, setSearch] = useState(defaultValue);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = search.trim();
    if (!trimmed) {
      router.push("/barbershops");
      return;
    }
    router.push(`/barbershops?search=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full items-center gap-[8px]">
      <Input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Buscar"
        aria-label="Buscar barbearia ou serviço"
        className="h-[36px] flex-1 rounded-[8px] border-[#26272B] bg-[#1A1B1F] px-[12px] text-[14px] text-white placeholder:text-[#838896] focus-visible:border-[#8162FF] focus-visible:ring-0"
      />
      <Button
        type="submit"
        size="icon"
        aria-label="Buscar"
        className="size-[36px] shrink-0 rounded-[8px] bg-[#8162FF] text-white hover:bg-[#8162FF]/90"
      >
        <SearchIcon className="size-[20px]" />
      </Button>
    </form>
  );
}
