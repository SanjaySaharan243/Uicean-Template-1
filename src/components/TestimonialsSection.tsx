import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/lentoData';

type FilterGroup = 'All' | 'Engineers' | 'Leaders' | 'Educators';

export const TestimonialsSection: React.FC = () => {
  const [group, setGroup] = useState<FilterGroup>('All');
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    if (group === 'All') return TESTIMONIALS;
    return TESTIMONIALS.filter((t) => t.roleGroup === group);
  }, [group]);

  const pageSize = 3;
  const maxPage = Math.max(0, Math.ceil(filtered.length / pageSize) - 1);
  const safePage = Math.min(page, maxPage);
  const visible = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);

  const handleGroupChange = (next: FilterGroup) => {
    setGroup(next);
    setPage(0);
  };

  return (
    <section id="reviews" className="bg-[#F9F8F6] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[560px]">
            <p className="text-[13px] font-medium text-[#6E6C66] mb-3">
              Member stories · 4.9 / 5 from 3,240+ rested professionals
            </p>
            <h2
              className="font-serif text-[#141413] leading-[1.1] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.15rem)' }}
            >
              People who stopped ending days{' '}
              <span className="italic">exhausted.</span>
            </h2>
          </div>

          {/* Filter Control */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#EEEDE6] p-1 self-start md:self-auto">
            {(['All', 'Engineers', 'Leaders', 'Educators'] as FilterGroup[]).map(
              (item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleGroupChange(item)}
                  className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    group === item
                      ? 'bg-white text-[#141413] shadow-[0_1px_3px_rgba(20,20,19,0.08)]'
                      : 'text-[#5F5E58] hover:text-[#141413]'
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div
          className={`mt-12 grid grid-cols-1 gap-6 ${
            visible.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          }`}
        >
          {visible.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[24px] bg-white p-7 border border-[#141413]/8 transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(20,20,19,0.14)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-0.5 text-[#141413]" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[12px] text-[#7B7973]">{item.source}</span>
                </div>

                <p className="mt-5 text-[15px] leading-[1.68] text-[#141413]">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#141413]/8">
                <p className="text-[13px] font-medium text-[#47580C] tabular-nums mb-4">
                  {item.metric}
                </p>
                <div className="flex items-center gap-3">
                  <span
                    style={{ backgroundColor: item.avatarBg, color: item.avatarFg }}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold"
                    aria-hidden="true"
                  >
                    {item.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-medium text-[#141413] truncate">
                      {item.name}
                    </p>
                    <p className="text-[12.5px] text-[#6E6C66] truncate">
                      {item.role} · {item.company}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        {maxPage > 0 && (
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {Array.from({ length: maxPage + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPage(idx)}
                  aria-label={`Show story page ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    safePage === idx ? 'w-7 bg-[#141413]' : 'w-2 bg-[#141413]/20 hover:bg-[#141413]/40'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => (p === 0 ? maxPage : p - 1))}
                aria-label="Previous stories"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#141413]/12 bg-white text-[#141413] hover:bg-[#F2F0EC] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => (p === maxPage ? 0 : p + 1))}
                aria-label="Next stories"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#141413]/12 bg-white text-[#141413] hover:bg-[#F2F0EC] transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
