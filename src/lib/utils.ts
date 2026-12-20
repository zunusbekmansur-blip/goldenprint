import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatKzt(value: number) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(value)) + " ₸";
}

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
