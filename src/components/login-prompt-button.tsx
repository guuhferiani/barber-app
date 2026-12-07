"use client";

import { useState } from "react";
import { LogInIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoginDialog } from "@/components/login-dialog";

export function LoginPromptButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        onClick={() => setOpen(true)}
        className="h-[40px] gap-[8px] rounded-[10px] bg-[#8162FF] px-[20px] text-[14px] font-bold text-white hover:bg-[#8162FF]/90"
      >
        <LogInIcon className="size-[16px]" />
        Fazer login
      </Button>
      <LoginDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
