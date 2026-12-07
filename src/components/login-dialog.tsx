"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginDialog({ open, onOpenChange }: LoginDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="w-[318px] max-w-[calc(100%-2rem)] gap-[20px] rounded-[10px] border border-[#26272B] bg-[#141518] p-[20px] ring-0"
      >
        <DialogHeader className="items-center gap-[8px] text-center">
          <DialogTitle className="text-[16px] font-bold leading-[1.4] text-white">
            Faça login na plataforma
          </DialogTitle>
          <DialogDescription className="text-[14px] leading-[1.4] text-[#838896]">
            Conecte-se usando sua conta do Google
          </DialogDescription>
        </DialogHeader>

        <Button
          type="button"
          variant="outline"
          onClick={() => {
            window.location.href = "/api/auth/google";
          }}
          className="h-[38px] w-full gap-[8px] rounded-[10px] border-[#26272B] bg-transparent text-[14px] font-bold text-white hover:bg-[#1A1B1F] hover:text-white"
        >
          <img
            src="/assets/icon-google.svg"
            alt="Google"
            className="size-[16px]"
          />
          Google
        </Button>
      </DialogContent>
    </Dialog>
  );
}
