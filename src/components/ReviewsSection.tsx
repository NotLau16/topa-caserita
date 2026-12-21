import React from 'react';
import { Star } from 'lucide-react';
import { BUSINESS_INFO, CUSTOMER_REVIEWS } from '../data/business';
import { Reveal } from './Reveal';

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="resenas"
      className="py-14 sm:py-20 bg-[#F3ECDD] border-t border-[#E4D9C5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Reveal variant="up">
          <div>
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1F1B] mb-1">
              <Star className="w-4 h-4 fill-[#E5B230] text-[#E5B230]" />
              <span className="font-mono">{BUSINESS_INFO.rating}</span>
              <span className="text-[#5E655E] font-normal">
                ({BUSINESS_INFO.reviewCount} reseñas en Google)
              </span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1A1F1B] tracking-tight">
              Opiniones de vecinos
            </h2>
          </div>
        </Reveal>
      </div>

      {/* Auto-scrolling rightward marquee (pauses on hover) */}
      <div className="reviews-marquee-wrap relative py-1">
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#F3ECDD] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#F3ECDD] to-transparent"
        />

        <div className="animate-reviews-right">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-stretch gap-5 pr-5">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={`${dup}-${review.author}`}
                  className="w-[300px] sm:w-[350px] shrink-0 flex flex-col justify-between p-6 rounded-3xl bg-[#FAF5EB] border border-[#E4DAC8]"
                >
                  <div>
                    <div className="flex items-center gap-0.5 mb-3">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#E5B230] text-[#E5B230]"
                        />
                      ))}
                    </div>
                    <p className="font-serif-display italic text-xl text-[#1A1F1B] leading-snug">
                      “{review.text}”
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#E6DDCB] flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1A1F1B]">{review.author}</span>
                    <span className="text-[#767D75] font-mono">{review.timeAgo}</span>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
