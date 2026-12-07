"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signInWithGoogleDemo } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function LoginDialog({
  open,
  onOpenChange,
  onSuccess,
}: LoginDialogProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleLogin(custom?: { name?: string; email?: string }) {
    startTransition(async () => {
      try {
        const user = await signInWithGoogleDemo(custom);
        toast.success(`Bem-vindo, ${user.name}!`);
        onOpenChange(false);
        setShowCustomForm(false);
        router.refresh();
        onSuccess?.();
      } catch {
        toast.error("Não foi possível realizar o login.");
      }
    });
  }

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

        {!showCustomForm ? (
          <div className="flex flex-col gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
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

            <button
              type="button"
              onClick={() => setShowCustomForm(true)}
              className="text-center text-[12px] text-[#838896] underline-offset-4 hover:text-white hover:underline"
            >
              Usar login rápido (sem Google)
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin({
                name: name || "Feriani",
                email: email || "feriani@gfbarber.com",
              });
            }}
            className="flex flex-col gap-3"
          >
            <Input
              placeholder="Seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-[36px] rounded-[8px] border-[#26272B] bg-[#1A1B1F] text-[14px] text-white placeholder:text-[#838896]"
            />
            <Input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-[36px] rounded-[8px] border-[#26272B] bg-[#1A1B1F] text-[14px] text-white placeholder:text-[#838896]"
            />
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                disabled={isPending}
                onClick={() => setShowCustomForm(false)}
                className="flex-1 rounded-[10px] bg-[#26272B] text-[14px] font-bold text-white hover:bg-[#26272B]/80"
              >
                Voltar
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="flex-1 rounded-[10px] bg-[#8162FF] text-[14px] font-bold text-white hover:bg-[#8162FF]/90"
              >
                {isPending ? "Entrando..." : "Entrar"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
