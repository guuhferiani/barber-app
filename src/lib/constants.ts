export interface CategoryOption {
  title: string;
  icon: string;
}

export const QUICK_SEARCH_CATEGORIES: CategoryOption[] = [
  { title: "Cabelo", icon: "/assets/icon-scissors.svg" },
  { title: "Barba", icon: "/assets/icon-mustache.svg" },
  { title: "Acabamento", icon: "/assets/icon-razor.svg" },
  { title: "Sobrancelha", icon: "/assets/icon-eyebrow.svg" },
  { title: "Massagem", icon: "/assets/icon-towel.svg" },
  { title: "Hidratação", icon: "/assets/icon-shampoo.svg" },
];

export const TIME_SLOTS = [
  "09:00",
  "09:45",
  "10:30",
  "11:15",
  "12:00",
  "12:45",
  "13:30",
  "14:15",
  "15:00",
  "15:45",
  "16:30",
  "17:15",
  "18:00",
];

export function formatCurrencyBRL(value: number): string {
  return Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatRating(value: number): string {
  return value.toFixed(1).replace(".", ",");
}
