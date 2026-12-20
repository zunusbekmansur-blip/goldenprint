import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  {
    variants: {
      variant: {
        gold: "bg-gold text-ink hover:bg-gold-light shadow-[0_8px_24px_-8px_rgba(212,175,55,0.7)]",
        dark: "bg-ink text-white hover:bg-graphite",
        outline: "border border-current hover:bg-white/10",
        ghost: "hover:bg-black/5",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-8 text-base",
      },
    },
    defaultVariants: { variant: "gold", size: "md" },
  },
);

type Props = VariantProps<typeof buttonVariants> & { className?: string };

export function Button({
  variant,
  size,
  className,
  ...props
}: Props & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  href,
  ...props
}: Props & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const external = /^(https?:|tel:|mailto:)/.test(href);
  if (external)
    return <a href={href} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  return <Link href={href} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
