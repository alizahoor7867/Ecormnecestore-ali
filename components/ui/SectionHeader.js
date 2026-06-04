import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

export default function SectionHeader({
  title,
  subtitle,
  linkHref,
  linkLabel = 'View All',
}) {
  return (
    <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {linkHref && (
        <Link
          href={linkHref}
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all"
        >
          {linkLabel}
          <FiArrowRight />
        </Link>
      )}
    </div>
  );
}
