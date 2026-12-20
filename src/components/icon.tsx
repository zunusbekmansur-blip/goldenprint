import {
  BookOpen,
  CalendarDays,
  Coffee,
  FileText,
  Flag,
  IdCard,
  Image as ImageIcon,
  Shirt,
  Sticker,
  type LucideProps,
} from "lucide-react";
import type { Service } from "@/lib/services";

const map = { BookOpen, CalendarDays, Coffee, FileText, Flag, IdCard, Image: ImageIcon, Shirt, Sticker };

export function ServiceIcon({ name, ...props }: { name: Service["icon"] } & LucideProps) {
  const C = map[name];
  return <C {...props} />;
}
