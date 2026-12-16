import type { FAQItem } from '../../types/common';
import { Accordion } from '../common/Accordion';

interface FAQSectionProps {
  id?: string;
  title: string;
  subtitle?: string;
  items: FAQItem[];
  dark?: boolean;
}

export function FAQSection({ id, title, subtitle, items, dark = false }: FAQSectionProps) {
  if (!items.length) return null;

  return (
    <section id={id} className="mx-auto max-w-[1440px] px-4 py-8 md:px-8 md:py-12">
      <div
        className={`rounded-2xl p-5 md:p-8 ${
          dark
            ? 'border border-white/15 bg-[#191E67]/75 text-white backdrop-blur-sm'
            : 'bg-white text-[#3D3D3D] shadow-sm'
        }`}
      >
        <h2
          className={`text-xl font-bold md:text-2xl ${
            dark ? 'text-white' : 'text-[#170F07]'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-1.5 text-sm ${dark ? 'text-[#D1D1D1]' : 'text-[#666666]'}`}>
            {subtitle}
          </p>
        )}
        <div className="mt-4">
          <Accordion items={items} dark={dark} />
        </div>
      </div>
    </section>
  );
}
