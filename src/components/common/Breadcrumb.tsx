import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumb({
  items,
  dark = false,
}: {
  items: BreadcrumbItem[];
  dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="py-3 text-xs md:text-sm">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {idx > 0 && (
                <span className={dark ? 'text-white/40' : 'text-[#888888]'}>/</span>
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`transition ${
                    dark
                      ? 'text-white/75 hover:text-[#FBB83B]'
                      : 'text-[#666666] hover:text-[#F47920]'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={`font-semibold ${
                    dark ? 'text-white' : 'text-[#170F07]'
                  }`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
