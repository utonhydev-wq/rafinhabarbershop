import type { LiveScheduleStatus } from '../utils/schedule';
import { ClockIcon } from './BrandIcons';

interface StatusBadgeProps {
  status: LiveScheduleStatus;
  variant?: 'pill' | 'compact';
  className?: string;
}

export function StatusBadge({
  status,
  variant = 'pill',
  className = '',
}: StatusBadgeProps) {
  const isOpen = status.isOpen;

  if (variant === 'compact') {
    return (
      <a
        href="#horarios"
        role="status"
        aria-live="polite"
        aria-label={`${status.headline}. ${status.detail}`}
        className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full border px-2 py-1 text-[11px] sm:px-3 sm:py-1.5 sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
          isOpen
            ? 'border-emerald-400/35 bg-emerald-500/[0.12] text-emerald-300 hover:bg-emerald-500/[0.18]'
            : 'border-red-400/35 bg-red-500/[0.12] text-red-300 hover:bg-red-500/[0.18]'
        } ${className}`}
      >
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          {isOpen && (
            <span className="animate-live-pulse absolute inset-0 rounded-full bg-emerald-400" />
          )}
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              isOpen ? 'bg-emerald-400' : 'bg-red-400'
            }`}
          />
        </span>
        <span className="sm:hidden">{isOpen ? 'Aberto' : 'Fechado'}</span>
        <span className="hidden sm:inline">{status.shortLabel}</span>
      </a>
    );
  }

  // Unified 2-line centered wide pill (Hero, Schedule Card & Mobile Menu)
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full max-w-sm flex-col items-center justify-center rounded-full border px-5 py-3 text-center ${
        isOpen
          ? 'border-emerald-400/35 bg-emerald-500/[0.11]'
          : 'border-red-400/35 bg-red-500/[0.11]'
      } ${className}`}
    >
      {/* Line 1: Indicator dot + bold live state */}
      <div className="flex items-center justify-center gap-2.5">
        <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
          {isOpen && (
            <span className="animate-live-pulse absolute inset-0 rounded-full bg-emerald-400" />
          )}
          <span
            className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
              isOpen ? 'bg-emerald-400' : 'bg-red-500'
            }`}
          />
        </span>
        <span
          className={`text-base font-semibold leading-tight ${
            isOpen ? 'text-emerald-300' : 'text-red-300'
          }`}
        >
          {status.headline}
        </span>
      </div>

      {/* Line 2: Clock SVG + clear schedule subtext */}
      <div className="mt-1 flex items-center justify-center gap-1.5 text-xs sm:text-sm text-zinc-200 leading-snug">
        <ClockIcon
          className={`h-3.5 w-3.5 shrink-0 ${
            isOpen ? 'text-emerald-300/85' : 'text-red-300/85'
          }`}
        />
        <span>{status.detail}</span>
      </div>
    </div>
  );
}
