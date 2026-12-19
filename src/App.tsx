import { useRef, useState, type FC } from 'react';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  InteractiveModals,
  type ActiveModalType,
} from './components/InteractiveModals';
import { Navbar } from './components/Navbar';
import { SchedulesSection } from './components/SchedulesSection';
import { StaffSection } from './components/StaffSection';
import { ThemeSection } from './components/ThemeSection';
import { usePageMotion } from './usePageMotion';

export const App: FC = () => {
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  usePageMotion(rootRef);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#090607] text-[#f5efe9]">
      <Navbar
        onOpenScheduleModal={() =>
          setActiveModal({ kind: 'schedule', preselectedId: 'college' })
        }
      />

      <main>
        <HeroSection
          onOpenOrderModal={() => setActiveModal({ kind: 'order' })}
          onOpenArchiveModal={() => setActiveModal({ kind: 'archive' })}
        />

        <AboutSection onOpenAboutModal={() => setActiveModal({ kind: 'about' })} />

        <ThemeSection onOpenThemeModal={() => setActiveModal({ kind: 'theme' })} />

        <SchedulesSection
          onSelectSchedule={(scheduleId) =>
            setActiveModal({ kind: 'schedule', preselectedId: scheduleId })
          }
          onViewAllSchedules={() =>
            setActiveModal({ kind: 'schedule', preselectedId: 'graduating' })
          }
        />

        <StaffSection />
      </main>

      <div data-campus className="relative isolate overflow-hidden bg-[#090607]">
        <img
          data-campus-drift
          src="/images/footer-campus.jpg"
          alt=""
          loading="lazy"
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center] opacity-55 sepia-[0.25] contrast-110"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'linear-gradient(180deg, #090607 1%, rgba(14,6,9,0.85) 9%, rgba(22,7,11,0.6) 20%, rgba(30,7,14,0.6) 50%, rgba(14,6,8,0.82) 76%, #090607 96%)',
          }}
        />
        <FaqSection />
        <Footer />
      </div>

      <InteractiveModals
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        onSwitchToOrder={() => setActiveModal({ kind: 'order' })}
      />
    </div>
  );
};

export default App;
