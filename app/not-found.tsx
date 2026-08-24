import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-kus py-24 md:py-32 text-center">
      <p className="text-kus-accent font-display text-8xl md:text-9xl">404</p>
      <h1 className="font-display text-2xl md:text-3xl mt-4">Сторінку не знайдено</h1>
      <p className="text-kus-mist mt-3">Можливо, товар більше недоступний або посилання застаріле.</p>
      <Link
        href="/"
        className="inline-flex items-center justify-center bg-kus-white text-kus-black font-medium px-7 py-3.5 bite-btn hover:bg-kus-accent transition-colors focus-ring mt-8"
      >
        На головну
      </Link>
    </div>
  );
}
