
import { Head, Link } from '@inertiajs/react';
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Compass,
    Orbit,
    Rocket,
    Sparkles,
    Telescope,
} from 'lucide-react';

import AppLogoIcon from '@/components/app-logo-icon';
import { login, register } from '@/routes';

const spaceBackground = '/images/space-background.png';

const destinations = [
    {
        number: '01',
        category: 'PLANETARY EXPLORATION',
        title: 'Solar System',
        description:
            'Explore the Sun, planets, moons, and other fascinating objects in our cosmic neighborhood.',
        href: '/solar-system',
        icon: Orbit,
        color: 'text-orange-300',
        border: 'border-orange-400/25 hover:border-orange-400/60',
        glow: 'bg-orange-500/10',
        link: 'Explore planets',
    },
    {
        number: '02',
        category: 'BEYOND OUR WORLD',
        title: 'Deep Space',
        description:
            'Travel through distant galaxies, beautiful nebulae, black holes, and incredible stars.',
        href: '/deep-space',
        icon: Telescope,
        color: 'text-purple-300',
        border: 'border-purple-400/25 hover:border-purple-400/60',
        glow: 'bg-purple-500/10',
        link: 'Explore deep space',
    },
    {
        number: '03',
        category: 'THE LATEST DISCOVERIES',
        title: 'Discoveries',
        description:
            "Explore astronomy images, near-Earth asteroids, exoplanets, and NASA's space discoveries.",
        href: '/discoveries',
        icon: Compass,
        color: 'text-blue-300',
        border: 'border-blue-400/25 hover:border-blue-400/60',
        glow: 'bg-blue-400/10',
        link: 'View discoveries',
    },
];

function BrandLogo({ footer = false }: { footer?: boolean }) {
    return (
        <Link
            href="/"
            className="group inline-flex shrink-0 items-center gap-3"
        >
            <span
                className={`flex shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg shadow-orange-500/25 transition duration-300 group-hover:rotate-6 group-hover:scale-105 ${
                    footer ? 'size-9' : 'size-11'
                }`}
            >
                <AppLogoIcon
                    className={`text-white ${
                        footer ? 'size-5' : 'size-7'
                    }`}
                />
            </span>

            <span className="flex flex-col">
                <span
                    className={`font-black tracking-[0.16em] text-white transition group-hover:text-orange-200 ${
                        footer ? 'text-sm' : 'text-lg md:text-xl'
                    }`}
                >
                    LANKESTRA
                </span>

                <span
                    className={`mt-1 font-bold tracking-[0.19em] text-orange-300/80 ${
                        footer ? 'text-[7px]' : 'text-[9px]'
                    }`}
                >
                    EXPLORE THE UNIVERSE
                </span>
            </span>
        </Link>
    );
}

export default function Welcome() {
    return (
        <>
            <Head title="LANKESTRA | Explore the Universe" />

            <main className="min-h-screen overflow-hidden bg-[#020511] text-white">
                {/* NAVIGATION */}
                <header className="absolute inset-x-0 top-0 z-50 bg-transparent">
                    <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-5 px-5 py-3.5 md:px-10 lg:px-16">
                        <BrandLogo />

                        {/* DESKTOP NAVIGATION */}
                        <nav className="hidden items-center gap-1 p-1.5 md:flex">
                            <a
                                href="#home"
                                className="rounded-full px-4 py-2 text-sm font-medium text-white/65 transition hover:bg-white/[0.05] hover:text-orange-300"
                            >
                                Home
                            </a>

                            <a
                                href="#destinations"
                                className="rounded-full px-4 py-2 text-sm font-medium text-white/65 transition hover:bg-white/[0.05] hover:text-orange-300"
                            >
                                Solar System
                            </a>

                            <a
                                href="#destinations"
                                className="rounded-full px-4 py-2 text-sm font-medium text-white/65 transition hover:bg-white/[0.05] hover:text-purple-300"
                            >
                                Deep Space
                            </a>

                            <a
                                href="#destinations"
                                className="rounded-full px-4 py-2 text-sm font-medium text-white/65 transition hover:bg-white/[0.05] hover:text-blue-300"
                            >
                                Discoveries
                            </a>
                        </nav>

                        {/* AUTH BUTTONS */}
                        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
                            <Link
                                href={login()}
                                className="text-sm font-semibold text-white/75 transition hover:text-orange-300"
                            >
                                Login
                            </Link>

                            <Link
                                href={register()}
                                className="rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-4 py-2.5 text-xs font-bold shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-orange-500/40 sm:px-6 sm:text-sm"
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>

                    {/* MOBILE NAVIGATION */}
                    <nav className="flex items-center justify-center gap-1 border-t border-white/[0.04] px-2 py-2 md:hidden">
                        <a
                            href="#home"
                            className="rounded-full px-3 py-2 text-xs font-semibold text-white/65 transition hover:bg-white/[0.05] hover:text-orange-300"
                        >
                            Home
                        </a>

                        <a
                            href="#destinations"
                            className="rounded-full px-3 py-2 text-xs font-semibold text-white/65 transition hover:bg-white/[0.05] hover:text-orange-300"
                        >
                            Solar System
                        </a>

                        <a
                            href="#destinations"
                            className="rounded-full px-3 py-2 text-xs font-semibold text-white/65 transition hover:bg-white/[0.05] hover:text-purple-300"
                        >
                            Deep Space
                        </a>

                        <a
                            href="#destinations"
                            className="rounded-full px-3 py-2 text-xs font-semibold text-white/65 transition hover:bg-white/[0.05] hover:text-blue-300"
                        >
                            Discoveries
                        </a>
                    </nav>
                </header>

                {/* HERO SECTION */}
                <section
                    id="home"
                    className="relative isolate flex min-h-screen scroll-mt-24 items-center overflow-hidden"
                >
                    <div
                        className="absolute inset-0 -z-30 bg-cover bg-center"
                        style={{
                            backgroundImage: `url("${spaceBackground}")`,
                        }}
                    />

                    <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#020511]/95 via-[#020511]/75 to-[#020511]/55" />

                    <div className="absolute inset-0 -z-20 bg-gradient-to-b from-[#020511]/40 via-transparent to-[#020511]/95" />

                    <div className="absolute -right-40 -top-40 -z-10 h-[600px] w-[600px] rounded-full bg-purple-600/15 blur-[150px]" />

                    <div className="absolute right-[15%] top-[30%] -z-10 h-[300px] w-[300px] rounded-full bg-blue-500/15 blur-[130px]" />

                    <div className="absolute -bottom-40 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-orange-500/[0.08] blur-[130px]" />

                    <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-16 pt-[40px] md:px-10 md:pb-20 md:pt-[56px] lg:px-16 lg:pt-[72px]">
                        <div className="max-w-[760px]">
                            <div className="inline-flex items-center gap-3 rounded-full border border-orange-400/30 bg-black/30 px-4 py-2.5 text-[10px] font-bold tracking-[0.18em] text-orange-300 backdrop-blur-md sm:text-[11px]">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400 shadow-[0_0_12px_#fb923c]" />
                                EXPLORE · LEARN · DISCOVER
                            </div>

                            <h1 className="mt-7 text-5xl font-bold leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-[82px]">
                                Welcome to
                                <span className="mt-1 block bg-gradient-to-r from-orange-400 via-orange-500 to-pink-500 bg-clip-text italic text-transparent">
                                    LANKESTRA
                                </span>
                            </h1>

                            <p className="mt-6 max-w-[620px] text-base leading-8 text-gray-200 md:text-lg">
                                Your gateway to the universe. Explore planets,
                                galaxies, stars, and the latest discoveries in
                                space. Discover the wonders of the cosmos, one
                                journey at a time.
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <a
                                    href="#destinations"
                                    className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-7 py-3.5 text-sm font-bold shadow-[0_8px_30px_rgba(249,115,22,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(249,115,22,0.4)]"
                                >
                                    <Rocket className="h-4 w-4" />
                                    Start Exploring
                                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                                </a>

                                <a
                                    href="#destinations"
                                    className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/[0.05] px-7 py-3.5 text-sm font-semibold backdrop-blur-md transition duration-300 hover:border-orange-300/70 hover:bg-white/10"
                                >
                                    <Sparkles className="h-4 w-4" />
                                    Learn More
                                </a>
                            </div>

                            {/* FEATURE BAR */}
                            <div className="mt-9 grid max-w-[650px] grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/15 bg-[#080d20]/75 px-2 py-2.5 shadow-xl backdrop-blur-xl">
                                <a
                                    href="#destinations"
                                    className="flex items-center justify-center gap-2 rounded-xl px-2 py-2 transition hover:bg-orange-400/[0.07] hover:text-orange-300 sm:gap-3"
                                >
                                    <Orbit className="h-6 w-6 shrink-0 text-orange-400 sm:h-7 sm:w-7" />

                                    <span>
                                        <span className="block text-[10px] font-bold sm:text-xs">
                                            Solar System
                                        </span>

                                        <span className="mt-1 hidden text-[10px] text-gray-400 sm:block">
                                            Explore planets
                                        </span>
                                    </span>
                                </a>

                                <a
                                    href="#destinations"
                                    className="flex items-center justify-center gap-2 rounded-xl px-2 py-2 transition hover:bg-purple-400/[0.07] hover:text-purple-300 sm:gap-3"
                                >
                                    <Telescope className="h-6 w-6 shrink-0 text-purple-400 sm:h-7 sm:w-7" />

                                    <span>
                                        <span className="block text-[10px] font-bold sm:text-xs">
                                            Deep Space
                                        </span>

                                        <span className="mt-1 hidden text-[10px] text-gray-400 sm:block">
                                            Beyond our world
                                        </span>
                                    </span>
                                </a>

                                <a
                                    href="#destinations"
                                    className="flex items-center justify-center gap-2 rounded-xl px-2 py-2 transition hover:bg-blue-400/[0.07] hover:text-blue-300 sm:gap-3"
                                >
                                    <Compass className="h-6 w-6 shrink-0 text-blue-400 sm:h-7 sm:w-7" />

                                    <span>
                                        <span className="block text-[10px] font-bold sm:text-xs">
                                            Discoveries
                                        </span>

                                        <span className="mt-1 hidden text-[10px] text-gray-400 sm:block">
                                            NASA's latest findings
                                        </span>
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* SCROLL INDICATOR */}
                    <a
                        href="#destinations"
                        className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[9px] font-semibold tracking-[0.3em] text-white/65 transition hover:text-orange-300"
                    >
                        SCROLL TO EXPLORE
                        <ArrowDown className="h-5 w-5 animate-bounce text-orange-500" />
                    </a>
                </section>

                {/* DISCOVERY SECTION */}
                <section
                    id="destinations"
                    className="relative scroll-mt-4 overflow-hidden bg-[#050817] px-6 py-24 md:px-10 lg:px-16"
                >
                    <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange-500/[0.06] blur-[130px]" />

                    <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-500/[0.07] blur-[130px]" />

                    <div className="relative mx-auto max-w-[1400px]">
                        <div className="mb-14 text-center">
                            <p className="text-xs font-bold tracking-[0.35em] text-orange-400">
                                YOUR COSMIC JOURNEY
                            </p>

                            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
                                Discover What's Beyond
                            </h2>

                            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
                                From our neighboring planets to the farthest
                                galaxies, every discovery brings us closer to
                                understanding the universe.
                            </p>

                            <p className="mt-4 text-xs font-medium text-white/35">
                                Choose a destination to begin your journey.
                            </p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-3">
                            {destinations.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <article
                                        key={item.number}
                                        className={`group relative overflow-hidden rounded-3xl border bg-gradient-to-br from-white/[0.04] via-[#11101c]/90 to-[#080b19] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${item.border}`}
                                    >
                                        <div
                                            className={`absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl transition duration-300 group-hover:scale-125 ${item.glow}`}
                                        />

                                        <div className="relative">
                                            <div className="flex items-center justify-between">
                                                <div
                                                    className={`rounded-2xl border border-white/10 bg-white/[0.04] p-4 ${item.color}`}
                                                >
                                                    <Icon className="h-8 w-8" />
                                                </div>

                                                <span className="text-xs font-bold tracking-[0.2em] text-white/30">
                                                    {item.number}
                                                </span>
                                            </div>

                                            <p
                                                className={`mt-7 text-[10px] font-bold tracking-[0.2em] ${item.color}`}
                                            >
                                                {item.category}
                                            </p>

                                            <h3 className="mt-3 text-2xl font-bold">
                                                {item.title}
                                            </h3>

                                            <p className="mt-4 min-h-[84px] text-sm leading-7 text-gray-400">
                                                {item.description}
                                            </p>

                                            <Link
                                                href={item.href}
                                                className={`mt-7 inline-flex items-center gap-2 text-sm font-semibold transition group-hover:gap-3 ${item.color}`}
                                            >
                                                {item.link}
                                                <ArrowUpRight className="h-4 w-4" />
                                            </Link>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ABOUT SECTION */}
                <section className="relative isolate overflow-hidden bg-[#020511] px-6 py-20 md:px-10 lg:px-16">
                    <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/[0.07] blur-[120px]" />

                    <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-orange-500/[0.06] blur-[120px]" />

                    <div className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-blue-500/[0.06] blur-[120px]" />

                    <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-2">
                        <div>
                            <p className="text-xs font-bold tracking-[0.3em] text-orange-400">
                                ABOUT LANKESTRA
                            </p>

                            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                                Discover the universe,
                                <span className="block bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                                    one journey at a time.
                                </span>
                            </h2>

                            <p className="mt-5 text-sm leading-8 text-gray-400">
                                LANKESTRA brings space exploration and
                                astronomical information together in one
                                platform. Explore our solar system, journey
                                into deep space, and discover fascinating
                                astronomical information from NASA.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-purple-400/20 bg-gradient-to-br from-white/[0.06] via-[#101326]/90 to-[#080b19] p-7 shadow-[0_20px_80px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-9">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-400/20 bg-orange-400/10 text-orange-300">
                                <Sparkles className="h-6 w-6" />
                            </div>

                            <h3 className="mt-6 text-xl font-bold">
                                The universe is waiting.
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-400">
                                Start your journey and uncover the wonders
                                that lie beyond our planet.
                            </p>

                            <Link
                                href={register()}
                                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-6 py-3 text-sm font-bold transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-500/20"
                            >
                                Join LANKESTRA
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* FOOTER */}
                <footer className="bg-[#020511] px-6 py-8 md:px-10 lg:px-16">
                    <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 md:flex-row">
                        <BrandLogo footer />

                        <p className="text-center text-xs text-gray-500">
                            © 2026 LANKESTRA. Explore the universe, one
                            discovery at a time.
                        </p>

                        <a
                            href="#home"
                            className="text-xs font-semibold text-gray-400 transition hover:text-orange-300"
                        >
                            Back to top ↑
                        </a>
                    </div>
                </footer>
            </main>
        </>
    );
}
