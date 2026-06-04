import Link from 'next/link';

export default function PageBanner({ title, subtitle, breadcrumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-secondary py-14 md:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_rgba(248,86,6,0.15),_transparent_50%)]" />
      <div className="container-main relative text-center text-white">
        {breadcrumbs.length > 0 && (
          <nav className="mb-4 flex justify-center gap-2 text-sm text-slate-400">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            {breadcrumbs.map((b) => (
              <span key={b.label} className="flex items-center gap-2">
                <span>/</span>
                {b.href ? (
                  <Link href={b.href} className="hover:text-primary">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-primary">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
