import { GENERAL_BOOKING_URL } from '../data/barbershop';
import { WhatsAppIcon } from './BrandIcons';

export function FloatingWhatsApp() {
  return (
    <div className="bottom-safe-float fixed right-4 z-40 sm:right-6">
      <a
        href={GENERAL_BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp da Rafinha Barber Shop"
        title="Agendar no WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg shadow-black/45 transition-transform duration-200 hover:scale-105 hover:bg-[#15803D] active:scale-[0.96]"
      >
        <span
          aria-hidden="true"
          className="animate-wa-pulse pointer-events-none absolute inset-0 rounded-full bg-[#16A34A]"
        />
        <WhatsAppIcon className="relative h-6 w-6" />
      </a>
    </div>
  );
}
