import {
  SERVICES,
  buildWhatsAppUrl,
  type BarberService,
  type ServiceArtType,
} from '../data/barbershop';
import {
  ClipperLineArt,
  CornerBrackets,
  ScissorsAndRazorLineArt,
  StraightRazorLineArt,
  TrimmerLineArt,
} from './BarberLineArt';
import { WhatsAppIcon } from './BrandIcons';
import { ScrollReveal } from './ScrollReveal';

function ServiceLineArt({ type }: { type: ServiceArtType }) {
  switch (type) {
    case 'clipper':
      return <ClipperLineArt className="h-full w-full" />;
    case 'combo':
      return <ScissorsAndRazorLineArt className="h-full w-full" />;
    case 'razor':
      return <StraightRazorLineArt className="h-full w-full" />;
    case 'trimmer':
      return <TrimmerLineArt className="h-full w-full" />;
  }
}

function ServiceCard({
  service,
  delayMs,
}: {
  service: BarberService;
  delayMs: number;
}) {
  const bookingUrl = buildWhatsAppUrl(service.whatsappMessage);

  return (
    <ScrollReveal delayMs={delayMs} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#121216] transition-[transform,border-color] duration-250 ease-out hover:-translate-y-0.5 hover:border-[#D4A154]/45">
        {/* Bespoke Pure SVG Line-Art Architectural Header */}
        <div className="relative flex h-36 w-full items-center justify-center overflow-hidden border-b border-white/[0.07] bg-[#0F0F13] px-5 py-4">
          <div
            aria-hidden="true"
            className="architectural-grid pointer-events-none absolute inset-0 opacity-45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(65% 75% at 50% 50%, rgba(212, 161, 84, 0.08) 0%, rgba(15, 15, 19, 0) 75%)',
            }}
          />
          <CornerBrackets
            size="w-2.5 h-2.5"
            color="border-[#D4A154]/40 group-hover:border-[#D4A154]/75 transition-colors duration-250"
          />

          {/* Clean editorial index inside stage */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-3 tabular-nums font-display text-xs tracking-[0.14em] text-[#D4A154]/70"
          >
            {service.number}
          </span>

          <div className="relative h-24 w-40 text-[#D4A154]/85 transition-transform duration-300 ease-out group-hover:scale-[1.04]">
            <ServiceLineArt type={service.artType} />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <h3 className="font-display text-xl lg:text-[19px] xl:text-xl font-semibold uppercase tracking-[0.02em] text-[#F4F2EE] leading-snug">
              <span className="mr-1.5 tabular-nums text-[#D4A154]">
                {service.number}.
              </span>
              {service.title}
            </h3>

            <p className="mt-1.5 text-xs font-medium text-[#A1A1AA] leading-relaxed">
              {service.subtitle}
              {service.details.map((item) => (
                <span key={item}>
                  {' '}
                  <span className="text-white/25" aria-hidden="true">
                    ·
                  </span>{' '}
                  {item}
                </span>
              ))}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#C4C4CC]">
              {service.description}
            </p>
          </div>

          <div className="mt-5 border-t border-white/[0.06] pt-4">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#19191F] px-3.5 py-2.5 text-sm font-semibold text-[#F4F2EE] whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 hover:border-[#D4A154]/60 hover:bg-[#D4A154] hover:text-[#0B0B0D] active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Agendar serviço</span>
            </a>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

export function ServicesSection() {
  return (
    <section
      id="servicos"
      className="relative overflow-hidden scroll-mt-20 border-b border-white/[0.08] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-6xl lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#D4A154]">
                ✂️ Na cadeira da Rafinha Barber Shop
              </p>
              <h2
                className="mt-2 font-display font-bold uppercase tracking-[0.02em] text-[#F4F2EE] leading-[1.08]"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                  textWrap: 'balance',
                }}
              >
                Serviços de Barbearia
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
              Escolha o atendimento e fale direto no WhatsApp para confirmar
              valores atualizados e o melhor horário disponível.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              delayMs={index * 40}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
