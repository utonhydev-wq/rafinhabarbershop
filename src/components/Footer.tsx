import { BRAND, GENERAL_BOOKING_URL } from '../data/barbershop';
import {
  BrandLogo,
  GoogleMapsPinIcon,
  GoogleStarIcon,
  InstagramIcon,
  WhatsAppIcon,
} from './BrandIcons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="pb-safe-footer bg-[#0B0B0D] pt-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-6xl lg:px-8">
        <div className="grid grid-cols-1 gap-9 border-b border-white/[0.08] pb-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="#inicio"
              className="inline-flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A154]"
            >
              <BrandLogo
                sizeClass="w-11 h-11 shrink-0"
                className="ring-1 ring-[#D4A154]/40"
              />
              <div>
                <p className="font-display text-xl font-semibold uppercase tracking-[0.04em] text-[#F4F2EE]">
                  {BRAND.name}
                </p>
                <p className="text-xs text-[#9A9AA3]">{BRAND.address}</p>
              </div>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9A9AA3]">
              Barbearia com atendimento sob medida, acabamento preciso e
              agendamento prático direto pelo WhatsApp.
            </p>
          </div>

          {/* Operating Hours Summary */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D4A154]">
              Horários
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-[#B8B8C0] tabular-nums">
              <li>Seg: Fechado</li>
              <li>Ter a Sex: 09h–12h · 14h–19h</li>
              <li>Sábado: 09h–18h</li>
              <li>Domingo: 09h–12h</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D4A154]">
              Navegação
            </h3>
            <ul className="mt-3 space-y-1 text-sm text-[#B8B8C0]">
              <li>
                <a
                  href="#servicos"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#F4F2EE]"
                >
                  Serviços
                </a>
              </li>
              <li>
                <a
                  href="#horarios"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#F4F2EE]"
                >
                  Horários
                </a>
              </li>
              <li>
                <a
                  href="#avaliar"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#F4F2EE]"
                >
                  Avaliar no Google
                </a>
              </li>
              <li>
                <a
                  href="#localizacao"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#F4F2EE]"
                >
                  Localização
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Direct Channels */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D4A154]">
              Canais Oficiais
            </h3>
            <ul className="mt-3 space-y-1 text-sm text-[#B8B8C0]">
              <li>
                <a
                  href={GENERAL_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-2.5 transition-colors hover:text-[#F4F2EE]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span className="tabular-nums">{BRAND.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-2.5 transition-colors hover:text-[#F4F2EE]"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0 text-[#D4A154]" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-2.5 transition-colors hover:text-[#F4F2EE]"
                >
                  <GoogleMapsPinIcon className="h-4 w-4 shrink-0 text-[#D4A154]" />
                  <span>{BRAND.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-2.5 transition-colors hover:text-[#F4F2EE]"
                >
                  <GoogleStarIcon className="h-4 w-4 shrink-0 text-[#FBBF24]" />
                  <span>Avaliar no Google</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col gap-2 pt-6 text-xs text-[#7A7A85] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BRAND.name}. Todos os direitos reservados.
          </p>
          <p>{BRAND.address}</p>
        </div>
      </div>
    </footer>
  );
}
