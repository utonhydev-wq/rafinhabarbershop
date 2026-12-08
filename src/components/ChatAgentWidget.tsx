import { useEffect, useRef, useState, type FormEvent } from 'react';
import { GENERAL_BOOKING_URL } from '../data/barbershop';
import {
  generateAgentReply,
  generateWelcomeMessage,
  type ChatActionButton,
  type ChatQuickReply,
} from '../utils/chatAgent';
import type { LiveScheduleStatus } from '../utils/schedule';
import {
  ArrowUpRightIcon,
  BrandLogo,
  ChatBubbleIcon,
  CloseIcon,
  GoogleMapsPinIcon,
  GoogleStarIcon,
  InstagramIcon,
  SendIcon,
  WhatsAppIcon,
} from './BrandIcons';

interface ChatMessage {
  id: string;
  sender: 'agent' | 'user';
  text: string;
  actions?: ChatActionButton[];
  quickReplies?: ChatQuickReply[];
}

interface ChatAgentWidgetProps {
  status: LiveScheduleStatus;
}

function ActionButtonLink({ action }: { action: ChatActionButton }) {
  const stylesByKind = {
    whatsapp:
      'bg-[#16A34A] text-white border-transparent hover:bg-[#15803D]',
    maps: 'bg-[#1D1D24] text-[#F4F2EE] border-white/[0.14] hover:border-amber-400/60',
    instagram:
      'bg-[#1D1D24] text-[#F4F2EE] border-white/[0.14] hover:border-amber-400/60',
    review:
      'bg-[#D4A154] text-[#0B0B0D] border-transparent hover:bg-[#E2B46A]',
  } as const;

  return (
    <a
      href={action.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] ${stylesByKind[action.kind]}`}
    >
      {action.kind === 'whatsapp' && (
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
      )}
      {action.kind === 'maps' && (
        <GoogleMapsPinIcon className="h-4 w-4 shrink-0 text-amber-400" />
      )}
      {action.kind === 'instagram' && (
        <InstagramIcon className="h-4 w-4 shrink-0 text-amber-400" />
      )}
      {action.kind === 'review' && (
        <GoogleStarIcon className="h-4 w-4 shrink-0" />
      )}
      <span className="truncate">{action.label}</span>
      <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 opacity-80" />
    </a>
  );
}

export function ChatAgentWidget({ status }: ChatAgentWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [awaitingService, setAwaitingService] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const welcome = generateWelcomeMessage();
    return [
      {
        id: 'welcome',
        sender: 'agent',
        text: welcome.text,
        quickReplies: welcome.quickReplies,
      },
    ];
  });

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }

    const currentContext = { awaitingService };

    replyTimerRef.current = window.setTimeout(() => {
      const reply = generateAgentReply(trimmed, currentContext);
      setAwaitingService(Boolean(reply.awaitingService));
      setMessages((prev) => [
        ...prev,
        {
          id: `agent-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'agent',
          text: reply.text,
          actions: reply.actions,
          quickReplies: reply.quickReplies,
        },
      ]);
      setIsTyping(false);
      replyTimerRef.current = null;
    }, 350);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const latestAgentMessageId = [...messages]
    .reverse()
    .find((m) => m.sender === 'agent')?.id;

  return (
    <div className="bottom-safe-float fixed right-4 z-40 flex flex-col items-end gap-3 sm:right-6">
      {/* Floating Chat Panel (GPU-accelerated opacity + translateY) */}
      <section
        id="rafinha-chat-panel"
        role="dialog"
        aria-label="Atendimento Rafinha Barber"
        aria-hidden={!isOpen}
        className={`flex w-[calc(100vw-2rem)] max-w-[380px] sm:w-[360px] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121216] shadow-2xl shadow-black/75 transition-[opacity,transform] duration-250 ease-out will-change-[opacity,transform] ${
          isOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
        style={{
          maxHeight: isOpen
            ? 'min(520px, 70dvh, calc(100dvh - 11.5rem - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)))'
            : '0px',
          visibility: isOpen ? 'visible' : 'hidden',
        }}
      >
        {/* Chat Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#16161B] px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <BrandLogo
              sizeClass="w-9 h-9 shrink-0"
              className="ring-1 ring-amber-400/45"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold uppercase tracking-[0.04em] text-[#F4F2EE]">
                Atendimento Rafinha Barber
              </p>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    status.isOpen ? 'bg-emerald-400' : 'bg-red-500'
                  }`}
                />
                <span
                  className={
                    status.isOpen
                      ? 'font-medium text-emerald-300'
                      : 'font-medium text-red-300'
                  }
                >
                  {status.headline}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            onClick={() => setIsOpen(false)}
            aria-label="Fechar atendimento"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#121216] text-zinc-300 transition-[border-color,color,transform] duration-200 hover:border-amber-400/50 hover:text-white active:scale-95"
          >
            <CloseIcon className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Messages Area */}
        <div
          className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[#0E0E12] px-3.5 py-3.5"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {messages.map((msg) => {
            const isAgent = msg.sender === 'agent';
            const showChips =
              isAgent &&
              msg.quickReplies &&
              msg.quickReplies.length > 0 &&
              msg.id === latestAgentMessageId &&
              !isTyping;

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  isAgent ? 'items-start' : 'items-end'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    isAgent
                      ? 'rounded-tl-sm border border-white/[0.08] bg-[#17171D] text-[#E8E6E1]'
                      : 'rounded-tr-sm bg-[#D4A154] font-medium text-[#0B0B0D]'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Action CTAs inside Agent Reply */}
                {isAgent && msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2 flex w-full max-w-[88%] flex-col gap-2">
                    {msg.actions.map((action) => (
                      <ActionButtonLink
                        key={`${msg.id}-${action.label}`}
                        action={action}
                      />
                    ))}
                  </div>
                )}

                {/* 1-Tap Quick Reply Chips */}
                {showChips && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {msg.quickReplies!.map((chip) => (
                      <button
                        key={`${msg.id}-${chip.label}`}
                        type="button"
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => sendMessage(chip.prompt)}
                        className="inline-flex min-h-[36px] items-center rounded-lg border border-amber-400/30 bg-[#16161B] px-3 py-1.5 text-xs font-medium text-[#E8E6E1] transition-[border-color,background-color,color,transform] duration-150 hover:border-amber-400/75 hover:bg-[#1E1E25] hover:text-amber-300 active:scale-[0.97]"
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* Brief 350ms Typing Indicator */}
          {isTyping && (
            <div
              className="flex items-start"
              aria-live="polite"
              aria-label="Atendimento digitando"
            >
              <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-white/[0.08] bg-[#17171D] px-3.5 py-2.5 text-xs text-zinc-400">
                <span>digitando</span>
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  <span className="animate-typing-dot h-1.5 w-1.5 rounded-full bg-amber-400" />
                  <span
                    className="animate-typing-dot h-1.5 w-1.5 rounded-full bg-amber-400"
                    style={{ animationDelay: '150ms' }}
                  />
                  <span
                    className="animate-typing-dot h-1.5 w-1.5 rounded-full bg-amber-400"
                    style={{ animationDelay: '300ms' }}
                  />
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Text Input Form (text-base = 16px prevents Safari iOS auto-zoom) */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/[0.08] bg-[#16161B] p-2.5"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            tabIndex={isOpen ? 0 : -1}
            placeholder="Digite sua dúvida ou serviço..."
            aria-label="Digite sua mensagem"
            autoComplete="off"
            className="min-h-[44px] flex-1 rounded-xl border border-white/[0.1] bg-[#0E0E12] px-3.5 py-2 text-base text-[#F4F2EE] placeholder:text-zinc-500 focus:border-amber-400/60 focus:outline-none"
          />
          <button
            type="submit"
            tabIndex={isOpen ? 0 : -1}
            disabled={!inputValue.trim()}
            aria-label="Enviar mensagem"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4A154] text-[#0B0B0D] transition-[background-color,opacity,transform] duration-200 hover:bg-[#E2B46A] active:scale-95 disabled:opacity-40 disabled:hover:bg-[#D4A154]"
          >
            <SendIcon className="h-4.5 w-4.5" />
          </button>
        </form>
      </section>

      {/* 1. Agent Floating Button — Directly ABOVE the WhatsApp Button */}
      <div className="group relative flex items-center">
        {!isOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none mr-2.5 hidden lg:inline-flex items-center rounded-lg border border-white/10 bg-[#16161B] px-3 py-1.5 text-xs font-medium text-[#F4F2EE] shadow-lg shadow-black/50 opacity-0 translate-x-1 transition-[opacity,transform] duration-200 group-hover:translate-x-0 group-hover:opacity-100 whitespace-nowrap"
          >
            Atendimento rápido
          </span>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="rafinha-chat-panel"
          aria-label={
            isOpen
              ? 'Fechar atendimento rápido'
              : 'Abrir atendimento rápido da Rafinha Barber Shop'
          }
          className="relative flex h-[52px] w-[52px] items-center justify-center rounded-full border border-amber-400/50 bg-[#16161B] text-[#F4F2EE] shadow-lg shadow-black/55 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-amber-400/85 active:scale-95"
        >
          {/* Subtle top-right live indicator dot */}
          <span
            aria-hidden="true"
            className={`absolute right-0.5 top-0.5 h-3 w-3 rounded-full ring-2 ring-[#0B0B0D] ${
              status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />

          <span
            className={`absolute transition-[opacity,transform] duration-200 ${
              isOpen
                ? 'scale-75 rotate-45 opacity-0'
                : 'scale-100 rotate-0 opacity-100'
            }`}
          >
            <ChatBubbleIcon className="h-5.5 w-5.5 text-amber-300" />
          </span>
          <span
            className={`absolute transition-[opacity,transform] duration-200 ${
              isOpen
                ? 'scale-100 rotate-0 opacity-100'
                : 'scale-75 -rotate-45 opacity-0'
            }`}
          >
            <CloseIcon className="h-5.5 w-5.5 text-[#F4F2EE]" />
          </span>
        </button>
      </div>

      {/* 2. Official Floating WhatsApp Button — Directly BELOW the Agent Button */}
      <a
        href={GENERAL_BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp da Rafinha Barber Shop"
        title="Agendar no WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg shadow-black/50 transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] active:scale-95"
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
