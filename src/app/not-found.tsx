import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center bg-paper px-4 text-center">
      <div>
        <p className="text-8xl font-extrabold text-gold">404</p>
        <h1 className="mt-4 text-2xl font-bold">Страница не найдена</h1>
        <p className="mt-2 text-black/60">Возможно, она переехала. Начните с главной.</p>
        <ButtonLink href="/" className="mt-6">На главную</ButtonLink>
      </div>
    </section>
  );
}
