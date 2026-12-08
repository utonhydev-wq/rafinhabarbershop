import { GENERAL_BOOKING_URL, WEEKLY_SCHEDULE } from '../data/barbershop';
import type { LiveScheduleStatus } from '../utils/schedule';
import { CornerBrackets } from './BarberLineArt';
import { ClockIcon, WhatsAppIcon } from './BrandIcons';
import { ScrollReveal } from './ScrollReveal';
import { StatusBadge } from './StatusBadge';

interface ScheduleSectionProps {
  status: LiveScheduleStatus;
}

export function ScheduleSection({ status }: ScheduleSectionProps) {
  return (
    <section
      id="horarios"
      className="relative overflow-hidden scroll-mt-20 border-b border-white/[0.08] bg-[#0E0E12] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-6xl lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#D4A154]">
              ⏱️ Atualizado em tempo real
            </p>
            <h2
              className="mt-2 font-display font-bold uppercase tracking-[0.02em] text-[#F4F2EE] leading-[1.08]"
              style={{
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                textWrap: 'balance',
              }}
            >
              Horários de Funcionamento
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          {/* Left column: Centered "Agora na barbearia" Live Card */}
          <ScrollReveal className="h-full">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#121216] p-5 sm:p-6 transition-[transform,border-color] duration-250 ease-out hover:-translate-y-0.5 hover:border-white/15">
              {/* Thin amber top corner brackets */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <span className="absolute left-2.5 top-2.5 h-3 w-3 border-l border-t border-amber-400/50" />
                <span className="absolute right-2.5 top-2.5 h-3 w-3 border-r border-t border-amber-400/50" />
              </div>

              {/* Card Top Row */}
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                <span className="text-xs sm:text-sm text-zinc-400 whitespace-nowrap">
                  Agora na barbearia
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-200 tabular-nums whitespace-nowrap">
                  <ClockIcon className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>{status.timeLabel} (Recife/BRT)</span>
                </span>
              </div>

              {/* Centered Core Body */}
              <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
                <StatusBadge status={status} variant="pill" />

                <h3
                  className="mt-5 font-display font-bold uppercase tracking-tight text-[#F4F2EE] leading-[1.1]"
                  style={{
                    fontSize: 'clamp(1.25rem, 3.6vw, 1.55rem)',
                    textWrap: 'balance',
                  }}
                >
                  {status.cardHeading}
                </h3>

                <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-zinc-300">
                  {status.cardCopy}
                </p>
              </div>

              {/* Internal Footer + Full-Width CTA */}
              <div className="border-t border-white/10 pt-4">
                <p className="mb-4 text-center text-xs leading-relaxed text-zinc-400">
                  Atualização automática a cada 30s · Terça a sexta com pausa
                  das 12h às 14h.
                </p>

                <a
                  href={GENERAL_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#16A34A] px-5 py-3 text-sm sm:text-base font-semibold text-white whitespace-nowrap transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Agendar no WhatsApp</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Right column: Full Weekly Grid */}
          <ScrollReveal delayMs={40} className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121216] transition-[transform,border-color] duration-250 ease-out hover:-translate-y-0.5 hover:border-white/15">
              <CornerBrackets size="w-2.5 h-2.5" color="border-[#D4A154]/35" />

              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-6">
                <span className="text-sm font-semibold text-[#F4F2EE]">
                  Grade Semanal
                </span>
                <span className="text-xs text-[#9A9AA3]">
                  Segunda a Domingo
                </span>
              </div>

              <ul className="flex flex-1 flex-col justify-between divide-y divide-white/[0.06]">
                {WEEKLY_SCHEDULE.map((row) => {
                  const isToday = row.dayIndex === status.dayIndex;

                  return (
                    <li
                      key={row.dayIndex}
                      aria-current={isToday ? 'date' : undefined}
                      className={`flex flex-1 flex-col justify-center gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4 transition-colors ${
                        isToday ? 'bg-[#D4A154]/[0.09]' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`text-sm sm:text-base font-medium ${
                            isToday
                              ? 'text-[#F4F2EE] font-semibold'
                              : row.isClosed
                                ? 'text-[#8A8A94]'
                                : 'text-[#D4D4DC]'
                          }`}
                        >
                          {row.label}
                        </span>

                        {isToday && (
                          <span className="inline-flex items-center rounded bg-[#D4A154]/20 px-2 py-0.5 text-[11px] font-semibold text-[#E8C483]">
                            Hoje
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-baseline gap-x-2.5 sm:text-right">
                        <span
                          className={`tabular-nums text-sm sm:text-[15px] font-medium ${
                            row.isClosed
                              ? 'text-red-400/90'
                              : isToday
                                ? 'text-[#F4F2EE]'
                                : 'text-[#C4C4CC]'
                          }`}
                        >
                          {row.hours}
                        </span>
                        {row.note && (
                          <span className="text-xs text-[#8A8A94]">
                            · {row.note}
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
