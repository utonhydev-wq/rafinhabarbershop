import { useEffect, useState } from 'react';
import { BRAND, GENERAL_BOOKING_URL } from '../data/barbershop';
import type { LiveScheduleStatus } from '../utils/schedule';
import {
  BrandLogo,
  CloseIcon,
  MenuIcon,
  WhatsAppIcon,
} from './BrandIcons';
import { StatusBadge } from './StatusBadge';

interface HeaderProps {
  status: LiveScheduleStatus;
}

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#horarios', label: 'Horários' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#avaliar', label: 'Avaliar' },
];

export function Header({ status }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="pt-safe-header fixed inset-x-0 top-0 z-40 border-b border-white/[0.08] bg-[#0B0B0D]/[0.96]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand Lockup (100% visible, zero truncation) */}
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2 sm:gap-3 shrink-0 group"
          aria-label={BRAND.name}
        >
          <BrandLogo
            sizeClass="w-8 h-8 sm:w-10 sm:h-10 shrink-0"
            priority
            className="ring-1 ring-[#D4A154]/45 transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <span className="font-display text-[13px] min-[390px]:text-sm sm:text-base font-extrabold uppercase tracking-tight leading-tight text-[#F4F2EE] min-[350px]:whitespace-nowrap">
            RAFINHA{' '}
            <span className="max-[349px]:block">BARBER SHOP</span>
          </span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8B8C0]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F4F2EE] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-[#D4A154] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Live Status + Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <StatusBadge status={status} variant="compact" />

          <a
            href={GENERAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4A154] px-4 py-2 text-sm font-semibold text-[#0B0B0D] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#E2B46A] active:scale-[0.98]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Agendar</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex md:hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#141418] text-[#F4F2EE] transition-colors duration-200 hover:border-[#D4A154]/50 active:scale-[0.98]"
          >
            {mobileOpen ? (
              <CloseIcon className="w-5 h-5" />
            ) : (
              <MenuIcon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-white/[0.08] bg-[#0D0D10] px-4 pb-5 pt-4"
        >
          <div className="mb-4 flex justify-center">
            <StatusBadge status={status} variant="pill" />
          </div>

          <nav
            aria-label="Menu mobile"
            className="flex flex-col divide-y divide-white/[0.06]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center justify-between py-2.5 text-base font-medium text-[#E4E2DC] transition-colors hover:text-[#D4A154]"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#71717A]" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-3 border-t border-white/[0.08]">
            <a
              href={GENERAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#15803D] active:scale-[0.98]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Agendar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
