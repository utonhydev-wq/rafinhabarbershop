import { BRAND, GENERAL_BOOKING_URL } from '../data/barbershop';
import type { LiveScheduleStatus } from '../utils/schedule';
import { HeroArchitecturalBackdrop } from './BarberLineArt';
import {
  BrandLogo,
  GoogleMapsPinIcon,
  WhatsAppIcon,
} from './BrandIcons';
import { StatusBadge } from './StatusBadge';

interface HeroSectionProps {
  status: LiveScheduleStatus;
}

export function HeroSection({ status }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/[0.08] pt-[calc(4rem+env(safe-area-inset-top,0px))]"
    >
      {/* Pure CSS + SVG symmetrical architectural backdrop */}
      <HeroArchitecturalBackdrop />

      <div className="relative mx-auto flex min-h-[calc(100dvh-4rem)] max-w-3xl flex-col items-center justify-center px-4 py-7 text-center sm:px-6 sm:py-12">
        {/* 1. Official Logo centered alone at top with refined double frame */}
        <div className="animate-logo-breathe relative rounded-full border border-amber-400/35 bg-[#0E0E11] p-2 shadow-xl shadow-black/40">
          <div className="rounded-full border border-white/[0.08] p-0.5">
            <BrandLogo sizeClass="w-28 h-28 sm:w-32 sm:h-32" priority />
          </div>
        </div>

        {/* 2. Wide 2-line Live Status Pill */}
        <div className="mt-5 flex w-full justify-center">
          <StatusBadge status={status} variant="pill" />
        </div>

        {/* 3. Single-line centered brand & address identification */}
        <p className="mt-4 text-xs sm:text-sm font-medium tracking-wide text-amber-400/90">
          💈 {BRAND.name} · {BRAND.address}
        </p>

        {/* 4. Short, strong, centered 2-line Display Headline */}
        <h1
          className="mt-3 font-display text-center font-extrabold uppercase tracking-tight text-[#F4F2EE] leading-[1.05]"
          style={{ fontSize: 'clamp(2.15rem, 6.2vw, 4.1rem)' }}
        >
          <span className="block">CORTE NA RÉGUA E</span>
          <span className="block">BARBA FEITA NO DETALHE</span>
        </h1>

        {/* 5. Concise centered description */}
        <p className="mx-auto mt-3.5 max-w-md text-sm sm:text-base leading-relaxed text-zinc-300">
          Atendimento masculino direto na {BRAND.address}. Confira nossos
          horários em tempo real e garanta sua cadeira sem espera pelo WhatsApp.
        </p>

        {/* 6. Centered Action CTAs (stacked full-width on phone, side-by-side on tablet/desktop) */}
        <div className="mt-6 flex w-full max-w-sm flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row">
          <a
            href={GENERAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-shimmer-track inline-flex min-h-[48px] w-full sm:w-auto sm:min-w-[228px] items-center justify-center gap-2.5 rounded-lg bg-[#16A34A] px-6 py-3 text-sm sm:text-base font-semibold text-white whitespace-nowrap transition-[background-color,transform] duration-250 hover:-translate-y-0.5 hover:bg-[#15803D] active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>Agendar no WhatsApp</span>
          </a>

          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full sm:w-auto sm:min-w-[184px] items-center justify-center gap-2.5 rounded-lg border border-white/[0.14] bg-[#121216] px-6 py-3 text-sm sm:text-base font-medium text-[#F4F2EE] whitespace-nowrap transition-[border-color,background-color,transform] duration-250 hover:-translate-y-0.5 hover:border-amber-400/55 hover:bg-[#191920] active:scale-[0.98]"
          >
            <GoogleMapsPinIcon className="h-4.5 w-4.5 shrink-0 text-amber-400" />
            <span>Como chegar</span>
          </a>
        </div>
      </div>
    </section>
  );
}
