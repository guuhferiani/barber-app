"use client";

import { SmartphoneIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface PhoneItemProps {
  phone: string;
}

export function PhoneItem({ phone }: PhoneItemProps) {
  async function handleCopyPhone() {
    try {
      await navigator.clipboard.writeText(phone);
      toast.success("Telefone copiado com sucesso!");
    } catch {
      toast.error("Não foi possível copiar o telefone.");
    }
  }

  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-[10px]">
        <SmartphoneIcon className="size-[22px] text-white" />
        <p className="text-[14px] leading-[1.4] text-white">{phone}</p>
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={handleCopyPhone}
        className="h-[36px] rounded-[10px] border-[#26272B] bg-transparent px-[16px] py-[8px] text-[14px] font-bold text-white hover:bg-[#1A1B1F] hover:text-white"
      >
        Copiar
      </Button>
    </div>
  );
}
