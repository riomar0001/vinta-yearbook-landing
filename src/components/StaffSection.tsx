import type { FC } from 'react';
import {
  ADVISERS,
  CREATIVE_STAFF,
  DEPARTMENT_HEADS,
  EDITOR_IN_CHIEF,
  EXECUTIVE_EDITORS,
  type StaffMember,
} from '../data/siteData';

interface StaffCardProps {
  readonly member: StaffMember;
  readonly highlight?: boolean;
}

const StaffCard: FC<StaffCardProps> = ({ member, highlight = false }) => {
  return (
    <article data-reveal className="relative flex w-full max-w-[205px] flex-col items-center pt-12">
      <div
        className={`absolute top-0 z-10 h-[86px] w-[78px] overflow-hidden rounded-t-full border-2 shadow-[0_10px_24px_rgba(0,0,0,0.75)] ${
          highlight
            ? 'border-[#d9ac68]/75 bg-[#5a0d1c]'
            : 'border-[#9e273c]/65 bg-[#3d0813]'
        }`}
      >
        <img
          src={member.image}
          alt={`${member.name} — ${member.role}`}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(74,11,22,0.08) 0%, rgba(20,5,9,0.28) 100%)',
          }}
        />
      </div>

      <div
        className={`w-full grow rounded-lg px-3 sm:px-3.5 pt-11 pb-4 text-center transition-colors duration-200 hover:border-[#d9ac68]/50 ${
          highlight ? 'surface-card-crimson' : 'surface-card'
        }`}
      >
        <h3 className="font-serif text-[13px] font-semibold leading-snug text-white">
          {member.name}
        </h3>
        <p className="mt-1 text-xs font-medium tracking-wide text-[#cbbcb1]">
          {member.role}
        </p>
      </div>
    </article>
  );
};

export const StaffSection: FC = () => {
  const [artDirector, creativePhoto, chiefLayout, literaryEditor, newsFeatures] =
    DEPARTMENT_HEADS;
  const [graphicDesigner, seniorPhotographer] = CREATIVE_STAFF;

  return (
    <section
      id="staff"
      className="relative isolate overflow-hidden bg-[#090607] py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 60% 38% at 50% 40%, rgba(92,14,29,0.22) 0%, rgba(92,14,29,0.08) 55%, rgba(92,14,29,0) 100%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div data-reveal className="eyebrow-line">The Staff</div>

          <h2 data-words className="mt-5 font-serif text-[1.6rem] font-semibold tracking-tight text-white sm:text-3xl xl:text-4xl">
            Editorial Board &amp; Staff Organizational Tree
          </h2>

          <p data-reveal className="mt-3 text-sm leading-relaxed sm:text-[15px] text-[#bfb4ab]">
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim.
          </p>
        </div>

        <div className="mt-14 hidden flex-col items-center lg:flex">
          <div className="relative flex items-start justify-center gap-12">
            <div data-line="x" className="org-line pointer-events-none absolute top-[106px] left-1/2 z-0 h-px w-[52px] -translate-x-1/2" />
            <div data-line="y" className="org-line pointer-events-none absolute top-[106px] -bottom-6 left-1/2 z-0 w-px -translate-x-1/2" />
            {ADVISERS.map((member) => (
              <div key={member.id} className="relative z-10 w-[205px]">
                <StaffCard member={member} />
              </div>
            ))}
          </div>

          <div className="relative mt-6 flex w-full max-w-[720px] flex-col items-center">
            <div className="relative z-10 w-[205px]">
              <StaffCard member={EDITOR_IN_CHIEF} highlight />
            </div>

            <div className="relative -mt-10 flex w-full items-start justify-between px-4 pt-10">
              <div data-line="x" className="org-line pointer-events-none absolute top-[12px] left-[118px] right-[118px] z-0 h-px" />
              <div data-line="y" className="org-line pointer-events-none absolute top-[12px] left-[118px] z-0 h-[34px] w-px" />
              <div data-line="y" className="org-line pointer-events-none absolute top-[12px] right-[118px] z-0 h-[34px] w-px" />
              <div data-line="y" className="org-line pointer-events-none absolute top-[12px] -bottom-10 left-1/2 z-0 w-px -translate-x-1/2" />

              {EXECUTIVE_EDITORS.map((member) => (
                <div key={member.id} className="relative z-10 w-[205px]">
                  <StaffCard member={member} />
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-10 w-full max-w-[1120px]">
            <div data-line="x" className="org-line pointer-events-none absolute top-0 left-[calc(10%-8px)] right-[calc(10%-8px)] z-0 h-px" />

            <div className="grid grid-cols-5 gap-5 pt-7">
              {DEPARTMENT_HEADS.map((member) => (
                <div key={member.id} className="relative flex flex-col items-center">
                  <div data-line="y" className="org-line pointer-events-none absolute -top-7 left-1/2 z-0 h-7 w-px -translate-x-1/2" />
                  <StaffCard member={member} />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-5 pt-8">
              <div className="relative flex flex-col items-center">
                <div data-line="y" className="org-line pointer-events-none absolute -top-8 left-1/2 z-0 h-8 w-px -translate-x-1/2" />
                {graphicDesigner ? <StaffCard member={graphicDesigner} /> : null}
              </div>
              <div className="relative flex flex-col items-center">
                <div data-line="y" className="org-line pointer-events-none absolute -top-8 left-1/2 z-0 h-8 w-px -translate-x-1/2" />
                {seniorPhotographer ? <StaffCard member={seniorPhotographer} /> : null}
              </div>
              <div />
              <div />
              <div />
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-10 lg:hidden">
          <div>
            <p data-reveal className="mb-4 text-center text-xs font-semibold tracking-[0.2em] uppercase text-[#d9ac68]">
              Publication Advisers
            </p>
            <div className="staff-grid [&>:last-child:nth-child(odd)]:col-span-2">
              {ADVISERS.map((member) => (
                <StaffCard key={member.id} member={member} />
              ))}
            </div>
          </div>

          <div>
            <p data-reveal className="mb-4 text-center text-xs font-semibold tracking-[0.2em] uppercase text-[#d9ac68]">
              Executive Board
            </p>
            <div className="staff-grid [&>:first-child]:col-span-2">
              <StaffCard member={EDITOR_IN_CHIEF} highlight />
              {EXECUTIVE_EDITORS.map((member) => (
                <StaffCard key={member.id} member={member} />
              ))}
            </div>
          </div>

          <div>
            <p data-reveal className="mb-4 text-center text-xs font-semibold tracking-[0.2em] uppercase text-[#d9ac68]">
              Editorial &amp; Creative Division
            </p>
            <div className="staff-grid [&>:last-child:nth-child(odd)]:col-span-2">
              {[
                artDirector,
                creativePhoto,
                chiefLayout,
                literaryEditor,
                newsFeatures,
                graphicDesigner,
                seniorPhotographer,
              ]
                .filter((item): item is StaffMember => Boolean(item))
                .map((member) => (
                  <StaffCard key={member.id} member={member} />
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
