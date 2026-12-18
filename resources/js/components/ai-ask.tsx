
import { useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';

type ChatMessage = {
    id: string;
    role: 'user' | 'model';
    text: string;
};

type ApiResponse = {
    answer?: string;
    message?: string;
};

const suggestions = [
    {
        icon: '🪐',
        title: 'Explore planets',
        question: 'What makes each planet in our Solar System unique?',
    },
    {
        icon: '🕳️',
        title: 'Black holes',
        question: 'How do black holes form and what happens inside them?',
    },
    {
        icon: '🌌',
        title: 'Galaxies',
        question: 'What are galaxies and how many are in the universe?',
    },
    {
        icon: '🚀',
        title: 'Space exploration',
        question: 'What are the most exciting discoveries in space exploration?',
    },
];

const welcomeMessage =
    "Hello, explorer! 🌌 I'm LANKESTRA AI Ask, your personal space assistant. Ask me anything about planets, stars, galaxies, black holes, or the mysteries of the universe!";

export default function AiAsk() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: 'welcome',
            role: 'model',
            text: welcomeMessage,
        },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [typingMessageId, setTypingMessageId] = useState<string | null>(
        null,
    );
    const [typingText, setTypingText] = useState('');
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const bottomRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const messageCounter = useRef(0);

    const isBusy = loading || typingMessageId !== null;

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'end',
        });
    }, [messages, loading, typingText, isOpen]);

    useEffect(() => {
        if (isOpen) {
            const timeout = window.setTimeout(() => {
                inputRef.current?.focus();
            }, 200);

            return () => window.clearTimeout(timeout);
        }
    }, [isOpen]);

    // Typewriter animation for Gemini responses.
    useEffect(() => {
        if (!typingMessageId) return;

        const message = messages.find(
            (item) => item.id === typingMessageId,
        );

        if (!message) {
            setTypingMessageId(null);
            return;
        }

        let index = 0;
        setTypingText('');

        const interval = window.setInterval(() => {
            index = Math.min(index + 4, message.text.length);

            setTypingText(message.text.slice(0, index));

            if (index >= message.text.length) {
                window.clearInterval(interval);
                setTypingMessageId(null);
                setTypingText('');
            }
        }, 12);

        return () => window.clearInterval(interval);
    }, [typingMessageId, messages]);

    const sendMessage = async (
        event?: FormEvent<HTMLFormElement>,
        suggestedMessage?: string,
    ) => {
        event?.preventDefault();

        const message = (suggestedMessage ?? input).trim();

        if (!message || isBusy) return;

        const previousMessages = messages.slice(-12);

        const userMessage: ChatMessage = {
            id: `message-${++messageCounter.current}`,
            role: 'user',
            text: message,
        };

        setMessages((current) => [...current, userMessage]);
        setInput('');
        setError('');
        setLoading(true);

        try {
            const csrfToken = document
                .querySelector<HTMLMetaElement>(
                    'meta[name="csrf-token"]',
                )
                ?.getAttribute('content');

            const response = await fetch('/ai-ask', {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    ...(csrfToken
                        ? { 'X-CSRF-TOKEN': csrfToken }
                        : {}),
                },
                body: JSON.stringify({
                    message,
                    history: previousMessages.map(({ role, text }) => ({
                        role,
                        text,
                    })),
                }),
            });

            const data: ApiResponse = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                        'The AI assistant is temporarily unavailable.',
                );
            }

            if (!data.answer) {
                throw new Error(
                    'The AI returned an empty response. Please try again.',
                );
            }

            const answerMessage: ChatMessage = {
                id: `message-${++messageCounter.current}`,
                role: 'model',
                text: data.answer,
            };

            setMessages((current) => [
                ...current,
                answerMessage,
            ]);

            setTypingMessageId(answerMessage.id);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Unable to connect to LANKESTRA AI Ask.',
            );
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (
        event: KeyboardEvent<HTMLInputElement>,
    ) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            void sendMessage();
        }
    };

    const handleNewChat = () => {
        if (isBusy) return;

        const hasConversation =
            messages.length > 1 || input.trim().length > 0;

        if (
            hasConversation &&
            !window.confirm(
                'Start a new conversation? Your current chat will be cleared.',
            )
        ) {
            return;
        }

        setMessages([
            {
                id: 'welcome',
                role: 'model',
                text: "Fresh start, explorer! ✨ What would you like to discover about the universe?",
            },
        ]);

        setInput('');
        setError('');
        setCopiedId(null);
        setTypingText('');
        setTypingMessageId(null);
    };

    const copyResponse = async (
        message: ChatMessage,
    ) => {
        try {
            await navigator.clipboard.writeText(message.text);
            setCopiedId(message.id);

            window.setTimeout(() => {
                setCopiedId((current) =>
                    current === message.id ? null : current,
                );
            }, 1800);
        } catch {
            setError(
                'Unable to copy the response. Please try again.',
            );
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-[100] font-sans sm:bottom-6 sm:right-6">
            {isOpen && (
                <section
                    className="mb-4 flex h-[min(650px,calc(100dvh-105px))] w-[min(410px,calc(100vw-24px))] flex-col overflow-hidden rounded-[28px] border border-purple-300/20 bg-[#080d20]/[0.97] shadow-[0_0_70px_rgba(111,72,210,0.25)] backdrop-blur-2xl"
                    aria-label="LANKESTRA AI Ask chat"
                >
                    {/* HEADER */}
                    <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#211642] via-[#171638] to-[#101a35] px-5 py-5">
                        <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl" />

                        <div className="relative flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-200/20 bg-gradient-to-br from-orange-400/20 to-purple-500/30 text-2xl shadow-lg">
                                    ✦
                                    <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#171638] bg-emerald-400" />
                                </div>

                                <div>
                                    <h2 className="font-bold tracking-wide text-white">
                                        LANKESTRA AI
                                    </h2>

                                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-purple-200/80">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                        AI Ask · Space Assistant
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleNewChat}
                                    disabled={isBusy}
                                    title="Start a new chat"
                                    className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-xs text-purple-100 transition hover:bg-white/15 disabled:opacity-40"
                                >
                                    + New chat
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    aria-label="Close AI Ask"
                                    className="flex h-9 w-9 items-center justify-center rounded-xl text-xl text-gray-300 transition hover:bg-white/10 hover:text-white"
                                >
                                    ×
                                </button>
                            </div>
                        </div>

                        <div className="relative mt-4 flex items-center gap-2 text-[10px] tracking-[0.15em] text-purple-200/50">
                            <span>✧</span>
                            EXPLORE THE UNIVERSE WITH AI
                            <span>✧</span>
                        </div>
                    </header>

                    {/* CHAT MESSAGES */}
                    <div
                        className="flex-1 space-y-5 overflow-y-auto scroll-smooth px-4 py-5"
                        role="log"
                        aria-live="polite"
                        aria-label="Chat messages"
                    >
                        <div className="text-center">
                            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] text-gray-500">
                                YOUR SPACE CONVERSATION
                            </span>
                        </div>

                        {messages.map((item) => {
                            const isTyping =
                                item.id === typingMessageId;

                            const displayText = isTyping
                                ? typingText
                                : item.text;

                            return (
                                <div
                                    key={item.id}
                                    className={`flex ${
                                        item.role === 'user'
                                            ? 'justify-end'
                                            : 'justify-start'
                                    }`}
                                >
                                    {item.role === 'model' && (
                                        <div className="mr-2 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-purple-300/15 bg-purple-400/15 text-sm text-purple-200">
                                            ✦
                                        </div>
                                    )}

                                    <div className="max-w-[85%]">
                                        <div
                                            className={`whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 ${
                                                item.role === 'user'
                                                    ? 'rounded-br-md bg-gradient-to-br from-orange-500 to-pink-600 text-white shadow-lg shadow-orange-950/20'
                                                    : 'rounded-bl-md border border-white/10 bg-white/[0.06] text-gray-200'
                                            }`}
                                        >
                                            {displayText}
                                            {isTyping && (
                                                <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-purple-300 align-middle" />
                                            )}
                                        </div>

                                        {item.role === 'model' &&
                                            item.id !== 'welcome' &&
                                            !isTyping && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        void copyResponse(item)
                                                    }
                                                    className="mt-2 ml-1 flex items-center gap-1.5 text-[10px] text-gray-500 transition hover:text-purple-200"
                                                    title="Copy response"
                                                >
                                                    {copiedId === item.id
                                                        ? '✓ Copied!'
                                                        : '▢ Copy response'}
                                                </button>
                                            )}
                                    </div>
                                </div>
                            );
                        })}

                        {/* LOADING INDICATOR */}
                        {loading && (
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-400/15 text-sm text-purple-200">
                                    ✦
                                </div>

                                <div className="rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-4 py-3">
                                    <div className="flex items-center gap-1.5">
                                        <span className="h-2 w-2 animate-bounce rounded-full bg-purple-300" />
                                        <span className="h-2 w-2 animate-bounce rounded-full bg-purple-300 [animation-delay:150ms]" />
                                        <span className="h-2 w-2 animate-bounce rounded-full bg-purple-300 [animation-delay:300ms]" />
                                        <span className="ml-2 text-[10px] text-purple-200/60">
                                            Exploring the universe...
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* SUGGESTED QUESTIONS */}
                        {messages.length === 1 &&
                            !loading &&
                            typingMessageId === null && (
                                <div className="space-y-3 pt-2">
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gray-500">
                                        Suggested questions
                                    </p>

                                    <div className="grid grid-cols-2 gap-2">
                                        {suggestions.map((item) => (
                                            <button
                                                key={item.title}
                                                type="button"
                                                onClick={() =>
                                                    void sendMessage(
                                                        undefined,
                                                        item.question,
                                                    )
                                                }
                                                className="rounded-2xl border border-purple-300/15 bg-gradient-to-br from-purple-400/[0.08] to-blue-400/[0.04] p-3 text-left transition hover:-translate-y-0.5 hover:border-purple-300/40 hover:bg-purple-400/[0.13]"
                                            >
                                                <span className="text-lg">
                                                    {item.icon}
                                                </span>

                                                <span className="mt-2 block text-xs font-semibold text-gray-200">
                                                    {item.title}
                                                </span>

                                                <span className="mt-1 block text-[10px] leading-4 text-gray-500">
                                                    Ask and discover
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                        {/* ERROR MESSAGE */}
                        {error && (
                            <div className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-xs leading-5 text-red-200">
                                <div className="flex items-start justify-between gap-2">
                                    <span>{error}</span>

                                    <button
                                        type="button"
                                        onClick={() => setError('')}
                                        aria-label="Dismiss error"
                                        className="text-base leading-none hover:text-white"
                                    >
                                        ×
                                    </button>
                                </div>
                            </div>
                        )}

                        <div ref={bottomRef} />
                    </div>

                    {/* INPUT AREA */}
                    <form
                        onSubmit={(event) =>
                            void sendMessage(event)
                        }
                        className="border-t border-white/10 bg-[#090e20]/95 p-4"
                    >
                        <div className="flex items-center gap-2 rounded-2xl border border-purple-300/20 bg-white/[0.05] p-2 transition focus-within:border-purple-300/50 focus-within:shadow-[0_0_25px_rgba(139,92,246,0.13)]">
                            <input
                                ref={inputRef}
                                value={input}
                                onChange={(event) =>
                                    setInput(event.target.value)
                                }
                                onKeyDown={handleKeyDown}
                                disabled={isBusy}
                                maxLength={4000}
                                placeholder="Ask about the universe..."
                                aria-label="Type your message"
                                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-gray-500 disabled:opacity-50"
                            />

                            <button
                                type="submit"
                                disabled={!input.trim() || isBusy}
                                aria-label="Send message"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 text-lg text-white shadow-lg shadow-orange-950/20 transition hover:scale-105 hover:shadow-orange-500/20 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                {loading ? '…' : '↑'}
                            </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                            <span className="text-[10px] text-gray-500">
                                Powered by Gemini
                            </span>

                            <span className="text-[10px] text-gray-600">
                                Astronomy-focused AI ✦
                            </span>
                        </div>
                    </form>
                </section>
            )}

            {/* FLOATING AI BUTTON */}
            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={() => setIsOpen((value) => !value)}
                    aria-label={
                        isOpen ? 'Close AI Ask' : 'Open AI Ask'
                    }
                    className="group flex items-center gap-3 rounded-full border border-purple-300/30 bg-[#11142b]/95 py-2.5 pl-3 pr-5 text-white shadow-[0_0_35px_rgba(139,92,246,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-purple-300/60 hover:shadow-[0_0_45px_rgba(139,92,246,0.4)]"
                >
                    <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 text-xl shadow-lg">
                        ✦

                        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-[#11142b] bg-emerald-400" />
                    </span>

                    <span className="text-left">
                        <span className="block text-sm font-bold tracking-wide">
                            AI Ask
                        </span>

                        <span className="block text-[10px] text-purple-200/70">
                            Explore with AI
                        </span>
                    </span>

                    <span className="ml-1 text-lg text-purple-200 transition group-hover:translate-y-0.5">
                        {isOpen ? '↓' : '↑'}
                    </span>
                </button>
            </div>
        </div>
    );
}
