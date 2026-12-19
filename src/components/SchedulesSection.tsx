import type { FC } from 'react';
import { ArrowRight, GraduationCap, Landmark, Users } from 'lucide-react';
import { SCHEDULE_ITEMS, type ScheduleItem } from '../data/siteData';
import { WaveDivider } from './WaveDivider';

interface SchedulesSectionProps {
  readonly onSelectSchedule: (scheduleId: ScheduleItem['id']) => void;
  readonly onViewAllSchedules: () => void;
}

const renderScheduleIcon = (id: ScheduleItem['id']) => {
  switch (id) {
    case 'college':
      return <Landmark className="h-8 w-8 text-[#d9ac68]" strokeWidth={1.6} />;
    case 'graduating':
      return <GraduationCap className="h-8 w-8 text-[#d9ac68]" strokeWidth={1.6} />;
    case 'organizations':
      return <Users className="h-8 w-8 text-[#d9ac68]" strokeWidth={1.6} />;
  }
};

export const SchedulesSection: FC<SchedulesSectionProps> = ({
  onSelectSchedule,
  onViewAllSchedules,
}) => {
  return (
    <section
      id="schedules"
      className="relative isolate flex min-h-[700px] items-center overflow-hidden bg-[#090607] py-28 sm:min-h-[780px] sm:py-48 lg:min-h-[820px]"
    >
      <WaveDivider variant="theme-to-schedules" />

      <div data-camera-drift className="pointer-events-none absolute inset-0 -z-20">
        <img
          src="/images/schedules-camera.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full -scale-x-100 object-cover object-left"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(270deg, rgba(9,6,7,0.28) 0%, rgba(9,6,7,0.66) 30%, rgba(9,6,7,0.95) 54%, rgba(9,6,7,0.98) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,6,7,0.28) 0%, rgba(9,6,7,0) 20%, rgba(9,6,7,0) 52%, rgba(9,6,7,0.5) 72%, #090607 86%)',
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div data-reveal className="eyebrow-line eyebrow-line-left">Available Pictorial Schedules</div>

          <h2 data-words className="mt-5 font-serif text-[1.6rem] font-semibold leading-tight text-white sm:text-3xl xl:text-4xl">
            Consectetur Adipiscing
          </h2>

          <p data-reveal className="mt-4 max-w-md text-sm leading-relaxed sm:text-[15px] text-[#cfc4bb]">
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim.
          </p>

          <div data-reveal className="mt-8">
            <button
              type="button"
              onClick={onViewAllSchedules}
              className="btn-crimson inline-flex cursor-pointer items-center gap-2 rounded-md px-6 py-3 text-xs font-semibold tracking-wide text-white sm:text-sm"
            >
              <span>View Schedules</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
          {SCHEDULE_ITEMS.map((item) => (
            <article
              key={item.id}
              data-reveal
              className="surface-card group flex flex-col items-center rounded-xl px-5 py-7 text-center transition-[translate,border-color] duration-200 hover:-translate-y-1 hover:border-[#d9ac68]/45"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d9ac68]/20 bg-[#241317]/80 transition-transform duration-200 group-hover:scale-105">
                {renderScheduleIcon(item.id)}
              </div>

              <h3 className="mt-5 font-serif text-base font-semibold sm:text-lg leading-snug text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-xs font-medium tracking-wide text-[#cfc3b8]">
                {item.dates}
              </p>

              <p className="mt-1 mb-6 text-xs text-[#d9ac68]/80">
                {item.slotsRemaining} lorem ipsum
              </p>

              <button
                type="button"
                onClick={() => onSelectSchedule(item.id)}
                className="btn-outline-gold mt-auto w-full cursor-pointer rounded-md px-4 py-2.5 text-xs font-medium text-[#f5ede5]"
              >
                Reserve Slot
              </button>
            </article>
          ))}
        </div>
      </div>

      <WaveDivider variant="schedules-to-staff" />
    </section>
  );
};
