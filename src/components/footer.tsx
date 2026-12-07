import { InstagramIcon, YoutubeIcon } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto flex w-full items-center justify-between bg-[#1A1B1F] px-[20px] py-[24px]">
      <p className="text-[12px] leading-[1.4] text-[#838896]">
        © 2026 Copyright <span className="font-bold">Barber App</span>
      </p>

      <div className="flex items-center gap-[14px]">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="text-[#838896] transition-colors hover:text-[#8162FF]"
        >
          <InstagramIcon className="size-[18px]" />
        </a>

        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          className="text-[#838896] transition-colors hover:text-[#8162FF]"
        >
          <YoutubeIcon className="size-[18px]" />
        </a>

        <a
          href="https://whatsapp.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="text-[#838896] transition-colors hover:text-[#8162FF]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-[18px]"
          >
            <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
            <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
