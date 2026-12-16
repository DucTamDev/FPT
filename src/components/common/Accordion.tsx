import { useState } from 'react';
import type { FAQItem } from '../../types/common';

interface AccordionProps {
  items: FAQItem[];
  dark?: boolean;
}

export function Accordion({ items, dark = false }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E7E7E7]/60">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-4 md:py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className={`flex w-full items-start justify-between gap-4 text-left text-base font-semibold transition md:text-lg ${
                dark
                  ? 'text-white hover:text-[#FBB83B]'
                  : 'text-[#170F07] hover:text-[#F47920]'
              }`}
            >
              <span>{item.question}</span>
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition ${
                  dark
                    ? 'border-white/40 text-white'
                    : 'border-[#D1D1D1] text-[#888888]'
                }`}
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <div
                className={`mt-3 pr-8 text-sm leading-relaxed md:text-base ${
                  dark ? 'text-[#D1D1D1]' : 'text-[#555555]'
                }`}
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
