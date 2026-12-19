import { useState, type FC } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

const QUESTION_TEXT = 'text-sm font-medium sm:text-[15px]';
const ANSWER_TEXT = 'border-t border-white/8 px-6 pt-3.5 pb-5 text-sm leading-relaxed';

// Invisible copy sized to the longest answer, so toggling never changes the
// section height and the backdrop and footer stay still.
const FaqHeightReserve: FC = () => (
  <div className="invisible [grid-area:1/1]" aria-hidden="true">
    <div className="space-y-3.5">
      {FAQ_ITEMS.map((item) => (
        <div key={item.id} className={`border py-4 pr-14 pl-6 ${QUESTION_TEXT}`}>
          {item.question}
        </div>
      ))}
    </div>
    <div className="grid border-x">
      {FAQ_ITEMS.map((item) => (
        <p key={item.id} className={`[grid-area:1/1] ${ANSWER_TEXT}`}>
          {item.answer}
        </p>
      ))}
    </div>
  </div>
);

export const FaqSection: FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="pt-28 pb-12 sm:pt-36 sm:pb-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div data-reveal className="eyebrow-line eyebrow-line-left">FAQ</div>

          <h2 data-words id="faq-heading" className="mt-5 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[2.65rem]">
            Frequently Asked Questions
          </h2>

          <p data-reveal className="mt-4 max-w-sm text-sm leading-relaxed text-[#d6cac1] sm:text-[15px]">
            Consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore.
          </p>

          <div data-reveal className="mt-8">
            <a
              href="#faq"
              className="btn-crimson inline-flex cursor-pointer items-center gap-2 rounded-md px-6 py-3 text-xs font-semibold tracking-wide text-white sm:text-sm"
            >
              <span>Visit Help Center</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid lg:col-span-7">
          <FaqHeightReserve />
          <div className="space-y-3.5 [grid-area:1/1]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  data-reveal
                  className={`overflow-hidden rounded-lg border backdrop-blur-md transition-colors duration-200 ${
                    isOpen
                      ? 'border-[#d9ac68]/45 bg-[#1a0d11]/90'
                      : 'border-white/12 bg-[#140a0d]/82 hover:border-[#d9ac68]/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className={`text-[#f5ede6] ${QUESTION_TEXT}`}>
                      {item.question}
                    </span>
                    <Plus
                      className={`h-4 w-4 shrink-0 text-[#d9ac68] transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>

                  <div
                    id={`faq-panel-${item.id}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className={`text-[#cfc2b9] ${ANSWER_TEXT}`}>
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
