import { BRAND, GENERAL_BOOKING_URL } from '../data/barbershop';
import { BarberStripeRule, CornerBrackets } from './BarberLineArt';
import {
  ArrowUpRightIcon,
  GoogleMapsPinIcon,
  GoogleMarkIcon,
  GoogleStarIcon,
  InstagramIcon,
  WhatsAppIcon,
} from './BrandIcons';
import { ScrollReveal } from './ScrollReveal';

export function ReviewAndLocationSection() {
  return (
    <>
      {/* Avalie no Google */}
      <section
        id="avaliar"
        className="relative overflow-hidden scroll-mt-20 border-b border-white/[0.08] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-6xl lg:px-8">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-2xl border border-[#D4A154]/25 bg-[#121216] p-6 sm:p-9 lg:p-12 transition-[border-color] duration-250 hover:border-[#D4A154]/40">
              <div
                aria-hidden="true"
                className="architectural-grid pointer-events-none absolute inset-0 opacity-35"
              />
              <BarberStripeRule className="absolute inset-x-0 top-0 h-1.5" />
              <CornerBrackets size="w-3.5 h-3.5" color="border-[#D4A154]/50" />

              <div className="relative grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <GoogleMarkIcon className="h-5 w-5 shrink-0" />
                    <div
                      className="flex items-center gap-1 text-[#FBBF24]"
                      aria-label="5 estrelas no Google"
                    >
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <GoogleStarIcon key={idx} className="h-4.5 w-4.5" />
                      ))}
                    </div>
                  </div>

                  <h2
                    className="mt-4 font-display font-bold uppercase tracking-[0.02em] text-[#F4F2EE] leading-[1.08]"
                    style={{
                      fontSize: 'clamp(1.65rem, 3.8vw, 2.35rem)',
                      textWrap: 'balance',
                    }}
                  >
                    Já passou pela nossa cadeira? Avalie no Google.
                  </h2>

                  <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#B8B8C0]">
                    Sua avaliação real ajuda outros clientes da região a
                    encontrarem a{' '}
                    <strong className="font-semibold text-[#F4F2EE]">
                      {BRAND.name}
                    </strong>{' '}
                    e fortalece o trabalho da barbearia. Leva menos de um
                    minuto.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:col-span-5 lg:justify-end">
                  <a
                    href={BRAND.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-[#D4A154] px-6 py-3 text-sm sm:text-base font-semibold text-[#0B0B0D] whitespace-nowrap transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#E2B46A] active:scale-[0.98]"
                  >
                    <GoogleStarIcon className="h-4.5 w-4.5 shrink-0" />
                    <span>Deixar avaliação no Google</span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Localização & Contato */}
      <section
        id="localizacao"
        className="relative overflow-hidden scroll-mt-20 border-b border-white/[0.08] bg-[#0E0E12] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-6xl lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#D4A154]">
                📍 Onde estamos & contato direto
              </p>
              <h2
                className="mt-2 font-display font-bold uppercase tracking-[0.02em] text-[#F4F2EE] leading-[1.08]"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                  textWrap: 'balance',
                }}
              >
                Localização e Canais
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Address Highlight Card */}
            <ScrollReveal delayMs={40} className="lg:col-span-7">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#121216] p-6 sm:p-8 transition-[transform,border-color] duration-250 ease-out hover:-translate-y-0.5 hover:border-[#D4A154]/35">
                <CornerBrackets size="w-3 h-3" color="border-[#D4A154]/45" />

                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4A154]/30 bg-[#D4A154]/10 text-[#D4A154]">
                    <GoogleMapsPinIcon className="h-5 w-5" />
                  </div>

                  <p className="mt-5 text-xs font-medium text-[#9A9AA3]">
                    Endereço oficial
                  </p>
                  <h3
                    className="mt-1 font-display font-semibold uppercase tracking-[0.02em] text-[#F4F2EE] leading-tight"
                    style={{ fontSize: 'clamp(1.5rem, 4.2vw, 2rem)' }}
                  >
                    {BRAND.address}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#B8B8C0]">
                    Abra o trajeto direto no Google Maps para ver a rota exata
                    até a porta da {BRAND.name}.
                  </p>
                </div>

                <div className="mt-7 border-t border-white/[0.06] pt-5">
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-[#F4F2EE] px-5 py-3 text-sm font-semibold text-[#0B0B0D] whitespace-nowrap transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#D4A154] active:scale-[0.98]"
                  >
                    <GoogleMapsPinIcon className="h-4.5 w-4.5 shrink-0" />
                    <span>Abrir rota no Google Maps</span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Direct Channels: 1 col mobile, 2 cols tablet, stacked 5 cols desktop */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <ScrollReveal delayMs={80} className="h-full">
                <a
                  href={GENERAL_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#121216] p-6 transition-[transform,border-color] duration-250 ease-out hover:-translate-y-0.5 hover:border-emerald-500/45 active:scale-[0.98]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-emerald-400">
                      <WhatsAppIcon className="h-5 w-5 shrink-0" />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        WhatsApp
                      </span>
                    </div>
                    <ArrowUpRightIcon className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                  </div>

                  <div className="mt-5">
                    <p className="tabular-nums font-display text-2xl font-semibold text-[#F4F2EE]">
                      {BRAND.whatsappDisplay}
                    </p>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      Agendamentos e consulta rápida de horários disponíveis.
                    </p>
                  </div>
                </a>
              </ScrollReveal>

              <ScrollReveal delayMs={120} className="h-full">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#121216] p-6 transition-[transform,border-color] duration-250 ease-out hover:-translate-y-0.5 hover:border-[#D4A154]/50 active:scale-[0.98]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-[#D4A154]">
                      <InstagramIcon className="h-5 w-5 shrink-0" />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        Instagram
                      </span>
                    </div>
                    <ArrowUpRightIcon className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D4A154]" />
                  </div>

                  <div className="mt-5">
                    <p className="font-display text-2xl font-semibold text-[#F4F2EE] break-all sm:break-normal">
                      {BRAND.instagramHandle}
                    </p>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      Acompanhe cortes recentes e novidades do dia a dia.
                    </p>
                  </div>
                </a>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
