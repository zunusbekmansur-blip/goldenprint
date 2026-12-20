import { z } from "zod";

export const orderSchema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s()-]{9,18}$/, "Укажите телефон, например +7 700 000 00 00"),
  email: z.union([z.literal(""), z.string().trim().email("Неверный e-mail")]),
  company: z.string().trim().max(120).optional(),
  service: z.string().min(1, "Выберите услугу"),
  quantity: z.string().trim().max(40).optional(),
  details: z.string().trim().max(2000).optional(),
  estimate: z.string().optional(),
  delivery: z.enum(["pickup", "delivery"]),
  // honeypot против спама
  website: z.string().max(0).optional(),
  consent: z.literal(true, { error: "Нужно согласие на обработку данных" }),
});

export type OrderValues = z.infer<typeof orderSchema>;

export const orderStatuses = {
  new: "Новый",
  in_progress: "В работе",
  ready: "Готов",
  done: "Выдан",
  cancelled: "Отменён",
} as const;
