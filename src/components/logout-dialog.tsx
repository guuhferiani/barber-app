"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signOutAction } from "@/actions/auth";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface LogoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function LogoutDialog({
  open,
  onOpenChange,
  onSuccess,
}: LogoutDialogProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleLogout() {
    startTransition(async () => {
      try {
        await signOutAction();
        toast.success("Você saiu da sua conta.");
        onOpenChange(false);
        router.refresh();
        onSuccess?.();
      } catch {
        toast.error("Erro ao sair da conta.");
      }
    });
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="w-[318px] max-w-[calc(100%-2rem)] gap-[20px] rounded-[10px] border border-[#26272B] bg-[#141518] p-[20px] ring-0">
        <AlertDialogHeader className="items-center gap-[8px] text-center sm:place-items-center sm:text-center">
          <AlertDialogTitle className="text-[16px] font-bold leading-[1.4] text-white">
            Sair
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[14px] leading-[1.4] text-[#838896]">
            Deseja mesmo sair da plataforma?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="flex w-full gap-[10px]">
          <Button
            type="button"
            disabled={isPending}
            onClick={() => onOpenChange(false)}
            className="h-[38px] flex-1 rounded-[10px] bg-[#26272B] text-[14px] font-bold text-white hover:bg-[#26272B]/80"
          >
            Cancelar
          </Button>
          <Button
            type="button"
            disabled={isPending}
            onClick={handleLogout}
            className="h-[38px] flex-1 rounded-[10px] bg-[#EF4444] text-[14px] font-bold text-white hover:bg-[#EF4444]/90"
          >
            {isPending ? "Saindo..." : "Sair"}
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
