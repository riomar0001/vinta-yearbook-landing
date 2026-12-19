import { useEffect, useRef, useState, type FC, type FormEvent } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BookOpen, Calendar, CheckCircle2, Sparkles, X } from 'lucide-react';
import {
  ARCHIVE_VOLUMES,
  SCHEDULE_ITEMS,
  type ScheduleItem,
} from '../data/siteData';
import { MOTION_OK } from '../usePageMotion';

export type ActiveModalType =
  | { readonly kind: 'order' }
  | { readonly kind: 'schedule'; readonly preselectedId: ScheduleItem['id'] }
  | { readonly kind: 'archive' }
  | { readonly kind: 'theme' }
  | { readonly kind: 'about' }
  | null;

interface InteractiveModalsProps {
  readonly modal: ActiveModalType;
  readonly onClose: () => void;
  readonly onSwitchToOrder: () => void;
}

const LOREM_COLLEGES = [
  'Lorem Ipsum Dolor Sit Amet',
  'Consectetur Adipiscing Elit',
  'Sed Do Eiusmod Tempor',
  'Incididunt Ut Labore Dolore',
  'Magna Aliqua Ut Enim',
  'Minim Veniam Quis Nostrud',
  'Exercitation Ullamco Laboris',
] as const;

export const InteractiveModals: FC<InteractiveModalsProps> = ({
  modal,
  onClose,
  onSwitchToOrder,
}) => {
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [college, setCollege] = useState<string>(LOREM_COLLEGES[0]);
  const [edition, setEdition] = useState<'hardcover' | 'collector'>('hardcover');
  const [scheduleId, setScheduleId] = useState<ScheduleItem['id']>('college');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  const { contextSafe } = useGSAP(
    () => {
      const wasOpen = wasOpenRef.current;
      wasOpenRef.current = modal !== null;
      if (!modal || !window.matchMedia(MOTION_OK).matches) return;
      if (!wasOpen) {
        gsap.from(overlayRef.current, { opacity: 0, duration: 0.25, ease: 'power2.out' });
      }
      gsap.from(panelRef.current, {
        opacity: 0,
        y: 16,
        scale: 0.97,
        duration: 0.35,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      });
    },
    { dependencies: [modal] },
  );

  const requestClose = contextSafe(() => {
    if (!overlayRef.current || !window.matchMedia(MOTION_OK).matches) {
      onClose();
      return;
    }
    gsap.to(panelRef.current, { y: 8, scale: 0.98, duration: 0.2, overwrite: true });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: 'power2.out',
      overwrite: true,
      onComplete: onClose,
    });
  });

  useEffect(() => {
    setSubmittedRef(null);
    setErrorMessage(null);
    if (modal?.kind === 'schedule') {
      setScheduleId(modal.preselectedId);
    }
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        requestClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal, requestClose]);

  if (!modal) {
    return null;
  }

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = studentName.trim();
    const trimmedId = studentId.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Lorem ipsum dolor sit amet.');
      return;
    }

    if (!/^\d{5,10}$/.test(trimmedId)) {
      setErrorMessage('Consectetur adipiscing elit (5–10 digits).');
      return;
    }

    setErrorMessage(null);
    const prefix = modal.kind === 'order' ? 'LRM-2026' : 'IPS-2026';
    const suffix = trimmedId.slice(-4);
    setSubmittedRef(`${prefix}-${suffix}`);
  };

  const selectedSchedule =
    SCHEDULE_ITEMS.find((item) => item.id === scheduleId) ?? SCHEDULE_ITEMS[0];

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          requestClose();
        }
      }}
    >
      <div ref={panelRef} data-lenis-prevent className="surface-card relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#d9ac68]/30 p-6 sm:p-8">
        <button
          type="button"
          onClick={requestClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#cfc4bc] transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {modal.kind === 'order' || modal.kind === 'schedule' ? (
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#d9ac68]">
              {modal.kind === 'order' ? (
                <>
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Lorem Ipsum 2026</span>
                </>
              ) : (
                <>
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Dolor Sit Amet</span>
                </>
              )}
            </div>

            <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
              {modal.kind === 'order'
                ? 'Lorem Ipsum Dolor Sit Amet'
                : 'Consectetur Adipiscing Elit'}
            </h3>

            {submittedRef ? (
              <div className="mt-6 rounded-xl border border-[#d9ac68]/35 bg-[#260b11]/70 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#d9ac68]" />
                <h4 className="mt-3 font-serif text-xl font-semibold text-white">
                  Lorem Ipsum Confirmed
                </h4>
                <p className="mt-2 text-sm text-[#d6c9c0]">
                  Lorem code:{' '}
                  <span className="font-mono font-semibold text-[#f0cfa0]">
                    {submittedRef}
                  </span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#bdb0a7]">
                  Sed do eiusmod tempor incididunt for {studentName.trim()} ({college}) ut
                  labore et dolore magna aliqua.
                </p>
                <button
                  type="button"
                  onClick={requestClose}
                  className="btn-crimson mt-6 cursor-pointer rounded-md px-6 py-2.5 text-xs font-semibold text-white"
                >
                  Lorem
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
                {modal.kind === 'schedule' ? (
                  <div>
                    <label
                      htmlFor="schedule-select"
                      className="block text-xs font-medium text-[#d5c8bf]"
                    >
                      Lorem Category
                    </label>
                    <select
                      id="schedule-select"
                      value={scheduleId}
                      onChange={(event) => {
                        const value = event.target.value;
                        if (
                          value === 'college' ||
                          value === 'graduating' ||
                          value === 'organizations'
                        ) {
                          setScheduleId(value);
                        }
                      }}
                      className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0f0a0c] px-3.5 py-2.5 text-sm text-white focus:border-[#d9ac68] focus:outline-none"
                    >
                      {SCHEDULE_ITEMS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.title} ({item.dates})
                        </option>
                      ))}
                    </select>
                    {selectedSchedule ? (
                      <p className="mt-2 text-xs text-[#b8aba2]">
                        Lorem: {selectedSchedule.venue} • Ipsum: {selectedSchedule.attire}
                      </p>
                    ) : null}
                  </div>
                ) : (
                  <div>
                    <span className="block text-xs font-medium text-[#d5c8bf]">
                      Lorem Edition
                    </span>
                    <div className="mt-1.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setEdition('hardcover')}
                        className={`cursor-pointer rounded-lg border p-3 text-left transition-colors ${
                          edition === 'hardcover'
                            ? 'border-[#d9ac68] bg-[#450916]/60'
                            : 'border-white/12 bg-[#0f0a0c]'
                        }`}
                      >
                        <div className="text-xs font-semibold text-white">
                          Lorem Hardcover
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#d9ac68]">
                          Dolor Sit + Amet Elit
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEdition('collector')}
                        className={`cursor-pointer rounded-lg border p-3 text-left transition-colors ${
                          edition === 'collector'
                            ? 'border-[#d9ac68] bg-[#450916]/60'
                            : 'border-white/12 bg-[#0f0a0c]'
                        }`}
                      >
                        <div className="text-xs font-semibold text-white">
                          Ipsum Collector
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#d9ac68]">
                          Tempor Labore + Magna
                        </div>
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="student-name"
                      className="block text-xs font-medium text-[#d5c8bf]"
                    >
                      Lorem Ipsum
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      required
                      value={studentName}
                      onChange={(event) => setStudentName(event.target.value)}
                      placeholder="Lorem Ipsum"
                      className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0f0a0c] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#d9ac68] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="student-id"
                      className="block text-xs font-medium text-[#d5c8bf]"
                    >
                      Dolor ID
                    </label>
                    <input
                      id="student-id"
                      type="text"
                      required
                      value={studentId}
                      onChange={(event) => setStudentId(event.target.value)}
                      placeholder="524189"
                      className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0f0a0c] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#d9ac68] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="student-college"
                    className="block text-xs font-medium text-[#d5c8bf]"
                  >
                    Consectetur Elit
                  </label>
                  <select
                    id="student-college"
                    value={college}
                    onChange={(event) => setCollege(event.target.value)}
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0f0a0c] px-3.5 py-2.5 text-sm text-white focus:border-[#d9ac68] focus:outline-none"
                  >
                    {LOREM_COLLEGES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                {errorMessage ? (
                  <p className="text-xs font-medium text-[#f27486]" role="alert">
                    {errorMessage}
                  </p>
                ) : null}

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={requestClose}
                    className="btn-outline-gold cursor-pointer rounded-md px-4 py-2.5 text-xs font-medium text-[#e5dad1]"
                  >
                    Lorem
                  </button>
                  <button
                    type="submit"
                    className="btn-crimson cursor-pointer rounded-md px-6 py-2.5 text-xs font-semibold text-white"
                  >
                    Ipsum Dolor
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : null}

        {modal.kind === 'archive' ? (
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#d9ac68]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Lorem Ipsum Vault</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
              Lorem Ipsum Archive
            </h3>
            <p className="mt-2 text-sm text-[#c7bbb2]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.
            </p>
            <div className="mt-5 space-y-3">
              {ARCHIVE_VOLUMES.map((volume) => (
                <div
                  key={volume.year}
                  className="flex flex-col justify-between gap-2 rounded-lg border border-white/12 bg-[#120b0e] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#6e1121] px-2 py-0.5 text-[10px] font-bold text-[#f0cfa0]">
                        {volume.year}
                      </span>
                      <h4 className="font-serif text-base font-semibold text-white">
                        {volume.title}
                      </h4>
                    </div>
                    <p className="mt-1 text-xs text-[#b9aca3]">{volume.subtitle}</p>
                  </div>
                  <div className="text-right text-xs text-[#d9ac68]">
                    <div>{volume.pages} Lorem</div>
                    <div className="text-[11px] text-[#aa9d94]">{volume.graduates}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onSwitchToOrder}
                className="btn-crimson cursor-pointer rounded-md px-5 py-2.5 text-xs font-semibold text-white"
              >
                Lorem Ipsum Dolor
              </button>
            </div>
          </div>
        ) : null}

        {modal.kind === 'theme' ? (
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#d9ac68]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Lorem Ipsum 2026</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
              Consectetur: Adipiscing Elit
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#cfc2b9]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
              nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg border border-white/10 bg-[#120a0d] p-3">
                <div className="font-serif text-xl font-semibold text-[#f0cfa0]">480</div>
                <div className="text-[11px] text-[#b8aba2]">Lorem Ipsum</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#120a0d] p-3">
                <div className="font-serif text-xl font-semibold text-[#f0cfa0]">24K</div>
                <div className="text-[11px] text-[#b8aba2]">Dolor Amet</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#120a0d] p-3">
                <div className="font-serif text-xl font-semibold text-[#f0cfa0]">75th</div>
                <div className="text-[11px] text-[#b8aba2]">Elit Tempor</div>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onSwitchToOrder}
                className="btn-crimson cursor-pointer rounded-md px-5 py-2.5 text-xs font-semibold text-white"
              >
                Lorem Ipsum
              </button>
            </div>
          </div>
        ) : null}

        {modal.kind === 'about' ? (
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#d9ac68]">
              <span>Lorem Ipsum 1951</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
              Lorem Ipsum Dolor Sit Amet
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#cfc2b9]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={requestClose}
                className="btn-crimson cursor-pointer rounded-md px-5 py-2.5 text-xs font-semibold text-white"
              >
                Lorem
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
