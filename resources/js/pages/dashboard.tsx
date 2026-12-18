
import { Head, Link } from '@inertiajs/react';
import DOMPurify from 'dompurify';
import {
    ArrowRight,
    ArrowUpRight,
    Bookmark,
    Image as ImageIcon,
    NotebookPen,
    Rocket,
    Sparkles,
    Telescope,
} from 'lucide-react';

import { dashboard } from '@/routes';

type Discovery = {
    title: string;
    date: string | null;
    explanation: string | null;
    url: string | null;
    image_url: string | null;
    hdurl: string | null;
    media_type: string;
    credit: string | null;
    credit_url: string | null;
    alt: string | null;
};

type DashboardProps = {
    favoritesCount: number;
    notesCount: number;
    discovery: Discovery;
};

export default function Dashboard({
    favoritesCount,
    notesCount,
    discovery,
}: DashboardProps) {
    const discoveryImage =
        discovery.media_type === 'image'
            ? discovery.image_url || discovery.hdurl
            : null;

    const safeExplanation = DOMPurify.sanitize(
        discovery.explanation ||
            'Explore an extraordinary feature from NASA and discover more about the universe.',
        {
            ALLOWED_TAGS: [
                'a',
                'strong',
                'b',
                'em',
                'i',
                'p',
                'br',
                'ul',
                'ol',
                'li',
                'sup',
                'sub',
            ],
            ALLOWED_ATTR: ['href', 'target', 'rel'],
        },
    );

    return (
        <>
            <Head title="Dashboard | LANKESTRA" />

            <main className="min-h-screen overflow-hidden bg-[#070B18] text-white">
                <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">

                    {/* BACKGROUND DECORATIONS */}
                    <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />
                    <div className="pointer-events-none absolute -left-32 top-[850px] h-96 w-96 rounded-full bg-orange-500/5 blur-[130px]" />

                    {/* FIRST SCREEN */}
                    <section className="relative flex flex-col justify-center gap-5 py-5 sm:gap-6 sm:py-8 lg:min-h-[calc(100vh-5rem)] lg:py-5">

                        {/* HERO */}
                        <div className="relative min-h-[490px] overflow-hidden rounded-[24px] border border-white/10 bg-[#11182B] sm:min-h-[430px] lg:min-h-[250px]">

                            {/* OPTIMIZED HERO BACKGROUND */}
                            <img
                                src="/images/DEarth.jpg"
                                alt=""
                                aria-hidden="true"
                                fetchPriority="high"
                                loading="eager"
                                decoding="async"
                                className="absolute inset-0 h-full w-full object-cover"
                                style={{ objectPosition: 'center 48%' }}
                            />

                            <div className="absolute inset-0 bg-gradient-to-r from-[#070B18]/35 via-[#070B18]/65 to-[#070B18]/90" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#070B18]/75 via-[#070B18]/15 to-[#070B18]/35" />

                            {/* HERO CONTENT */}
                            <div className="relative z-10 flex min-h-[490px] flex-col justify-between gap-8 p-5 sm:min-h-[430px] sm:p-8 lg:min-h-[250px] lg:flex-row lg:items-center lg:gap-5 lg:px-12 lg:py-8">

                                {/* LEFT SIDE */}
                                <div className="flex max-w-[700px] flex-col justify-center pt-5 sm:pt-3 lg:py-5">
                                    <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-5xl">
                                        Explore Beyond
                                        <span className="block bg-gradient-to-r from-orange-300 via-rose-300 to-violet-300 bg-clip-text text-transparent">
                                            The Stars.
                                        </span>
                                    </h1>

                                    <p className="mt-3 max-w-xl text-xs leading-6 text-slate-300 sm:text-sm sm:leading-7">
                                        Welcome to LANKESTRA, your gateway to
                                        exploring the wonders of space. Discover
                                        planets, distant galaxies, and extraordinary
                                        astronomical discoveries.
                                    </p>
                                </div>

                                {/* RIGHT SIDE */}
                                <div className="flex w-full flex-col items-start gap-5 pb-3 sm:pb-2 lg:w-auto lg:min-w-[290px] lg:items-end lg:gap-7 lg:py-5">

                                    {/* LABEL */}
                                    <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-orange-300/20 bg-[#070B18]/75 px-3 py-2 shadow-lg shadow-orange-500/5 backdrop-blur-md sm:px-4">
                                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-orange-300" />
                                        <span className="text-[8px] font-bold tracking-[0.12em] text-orange-200 sm:text-[10px] sm:tracking-[0.2em]">
                                            YOUR GATEWAY TO THE UNIVERSE
                                        </span>
                                    </div>

                                    {/* BUTTONS */}
                                    <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-start lg:justify-end">
                                        <Link
                                            href="/solar-system"
                                            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-400 to-rose-400 px-5 py-3 text-xs font-bold text-slate-950 shadow-lg shadow-orange-500/10 transition hover:-translate-y-0.5 sm:w-auto sm:text-sm"
                                        >
                                            Start Exploring
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>

                                        <Link
                                            href="/discoveries"
                                            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/10 sm:w-auto sm:text-sm"
                                        >
                                            View Discoveries
                                            <ArrowUpRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* COLLECTION + ABOUT */}
                        <div className="grid items-stretch gap-5 lg:grid-cols-2">

                            {/* SPACE COLLECTION */}
                            <section className="relative flex min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-orange-300/15 bg-gradient-to-br from-[#211A29] via-[#15192B] to-[#101729] p-5 sm:min-h-[360px] sm:p-6 lg:min-h-[390px] lg:p-7">

                                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-500/10 blur-[80px]" />
                                <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-violet-500/10 blur-[80px]" />

                                <div className="relative">
                                    <div className="mb-3">
                                        <span className="text-[10px] font-bold tracking-[0.22em] text-orange-300">
                                            YOUR SPACE COLLECTION
                                        </span>
                                    </div>

                                    <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                                        Your Personal Space
                                    </h2>

                                    <p className="mt-2 max-w-md text-xs leading-6 text-slate-400 sm:text-sm">
                                        Keep track of the discoveries you love
                                        and the notes you have collected along
                                        the way.
                                    </p>
                                </div>

                                <div className="relative mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4">

                                    {/* MY FAVORITES */}
                                    <Link
                                        href="/favorites"
                                        className="group flex min-h-[190px] flex-col justify-between rounded-2xl border border-orange-300/15 bg-orange-400/[0.06] p-3 transition duration-300 hover:-translate-y-1 hover:border-orange-300/40 hover:bg-orange-400/10 sm:min-h-[205px] sm:p-4"
                                    >
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-300/15 bg-orange-400/10 text-orange-300 sm:h-14 sm:w-14">
                                                <Bookmark className="h-6 w-6 sm:h-7 sm:w-7" />
                                            </div>

                                            <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:text-orange-200" />
                                        </div>

                                        <div className="mt-7">
                                            <p className="text-[8px] font-bold tracking-[0.12em] text-orange-300 sm:text-[9px]">
                                                SAVED DISCOVERIES
                                            </p>

                                            <h3 className="mt-2 text-base font-bold sm:text-lg">
                                                My Favorites
                                            </h3>

                                            <p className="mt-1 text-[10px] text-slate-400 sm:text-[11px]">
                                                View collection
                                            </p>

                                            <p className="mt-3 text-2xl font-bold tabular-nums text-orange-200 sm:text-3xl">
                                                {favoritesCount}
                                            </p>
                                            <p className="mt-1 text-[8px] font-semibold tracking-widest text-slate-500">
                                                SAVED
                                            </p>
                                        </div>
                                    </Link>

                                    {/* MY NOTES */}
                                    <Link
                                        href="/notes"
                                        className="group flex min-h-[190px] flex-col justify-between rounded-2xl border border-violet-300/15 bg-violet-400/[0.06] p-3 transition duration-300 hover:-translate-y-1 hover:border-violet-300/40 hover:bg-violet-400/10 sm:min-h-[205px] sm:p-4"
                                    >
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-300/15 bg-violet-400/10 text-violet-300 sm:h-14 sm:w-14">
                                                <NotebookPen className="h-6 w-6 sm:h-7 sm:w-7" />
                                            </div>

                                            <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:text-violet-200" />
                                        </div>

                                        <div className="mt-7">
                                            <p className="text-[8px] font-bold tracking-[0.12em] text-violet-300 sm:text-[9px]">
                                                PERSONAL NOTES
                                            </p>

                                            <h3 className="mt-2 text-base font-bold sm:text-lg">
                                                My Notes
                                            </h3>

                                            <p className="mt-1 text-[10px] text-slate-400 sm:text-[11px]">
                                                View your notes
                                            </p>

                                            <p className="mt-3 text-2xl font-bold tabular-nums text-violet-200 sm:text-3xl">
                                                {notesCount}
                                            </p>
                                            <p className="mt-1 text-[8px] font-semibold tracking-widest text-slate-500">
                                                CREATED
                                            </p>
                                        </div>
                                    </Link>
                                </div>
                            </section>

                            {/* ABOUT LANKESTRA */}
                            <section className="relative flex min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-orange-300/15 bg-gradient-to-br from-[#201A2B] via-[#15192B] to-[#101729] p-5 sm:min-h-[360px] sm:p-6 lg:min-h-[390px] lg:p-7">

                                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-400/10 blur-[80px]" />
                                <div className="pointer-events-none absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-violet-500/10 blur-[70px]" />

                                <div className="relative">
                                    <div className="mb-4">
                                        <span className="text-[10px] font-bold tracking-[0.22em] text-orange-300">
                                            ABOUT LANKESTRA
                                        </span>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-300/15 bg-orange-400/10 text-orange-300 sm:h-14 sm:w-14">
                                        <Rocket className="h-6 w-6 sm:h-7 sm:w-7" />
                                    </div>

                                    <h3 className="mt-4 text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
                                        Discover. Explore.
                                        <span className="block text-orange-200">
                                            Understand.
                                        </span>
                                    </h3>

                                    <p className="mt-3 text-xs leading-6 text-slate-300 sm:text-sm">
                                        LANKESTRA brings space exploration and
                                        astronomical information together in
                                        one platform. Explore the solar system,
                                        travel into deep space, and learn about
                                        discoveries beyond Earth.
                                    </p>
                                </div>

                                <div className="relative mt-6">
                                    <p className="text-[9px] font-bold tracking-[0.2em] text-slate-500">
                                        YOUR GATEWAY TO THE UNIVERSE
                                    </p>

                                    <Link
                                        href="/solar-system"
                                        className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-orange-400 to-rose-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:-translate-y-0.5 sm:text-sm"
                                    >
                                        Begin Exploring
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </section>
                        </div>

                        {/* SCROLL INDICATOR */}
                        <div className="flex items-center justify-center gap-2 pt-2 text-slate-500">
                            <span className="text-[9px] font-semibold tracking-[0.2em]">
                                CONTINUE EXPLORING
                            </span>
                            <ArrowRight className="h-3 w-3 rotate-90 text-orange-300" />
                        </div>
                    </section>

                    {/* SECOND SCREEN: LATEST NASA */}
                    <section className="relative flex flex-col justify-center gap-6 py-10 sm:py-12 lg:min-h-[calc(100vh-5rem)]">

                        {/* SECTION HEADING */}
                        <div>
                            <div className="mb-3">
                                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/[0.06] px-3 py-1.5 text-[10px] font-bold tracking-[0.22em] text-cyan-300">
                                    <Sparkles className="h-3.5 w-3.5" />
                                    EXPLORE THE COSMOS
                                </span>
                            </div>

                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Discover the Universe
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Explore extraordinary astronomical discoveries
                                from NASA.
                            </p>
                        </div>

                        {/* LATEST NASA FEATURE */}
                        <article className="group relative isolate overflow-hidden rounded-[28px] border border-cyan-300/15 bg-[#0D172A] shadow-2xl shadow-black/20">

                            {/* AMBIENT GLOW */}
                            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/[0.08] blur-[100px]" />
                            <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-violet-500/[0.10] blur-[100px]" />

                            {/* BANNER HEADER */}
                            <div className="relative flex flex-col items-start justify-between gap-4 border-b border-white/[0.07] px-5 py-5 sm:flex-row sm:items-center sm:px-8 sm:py-6">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                                        <Telescope className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <p className="text-[9px] font-bold tracking-[0.24em] text-cyan-300">
                                            NASA SPACE FEATURE
                                        </p>
                                        <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                                            Latest NASA Feature
                                        </h2>
                                    </div>
                                </div>

                                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-2 text-[9px] font-bold tracking-[0.14em] text-emerald-200">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]" />
                                    DAILY COSMIC DISCOVERY
                                </span>
                            </div>

                            <div className="relative grid md:grid-cols-[1.05fr_0.95fr]">

                                {/* NASA IMAGE */}
                                <div className="relative min-h-[260px] overflow-hidden bg-[#101D32] sm:min-h-[370px] lg:min-h-[490px]">
                                    {discoveryImage ? (
                                        <img
                                            src={discoveryImage}
                                            alt={
                                                discovery.alt ||
                                                discovery.title
                                            }
                                            loading="lazy"
                                            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                                            onError={(event) => {
                                                event.currentTarget.style.display =
                                                    'none';
                                            }}
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#182943] via-[#101D32] to-[#17152C]">
                                            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-300/15 bg-cyan-300/[0.06]">
                                                <ImageIcon className="h-9 w-9 text-cyan-200/50" />
                                            </div>
                                            <p className="text-xs text-slate-500">
                                                NASA image currently unavailable
                                            </p>
                                        </div>
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#070B18]/90 via-[#070B18]/10 to-[#070B18]/10" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0D172A]/20" />

                                    <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                                        <div className="rounded-xl border border-white/10 bg-[#070B18]/65 px-4 py-3 backdrop-blur-xl">
                                            <p className="text-[9px] font-bold tracking-[0.2em] text-cyan-200">
                                                ASTRONOMY PICTURE
                                            </p>
                                            <p className="mt-1 text-xs font-semibold text-white">
                                                OF THE DAY
                                            </p>
                                        </div>

                                        {discovery.date && (
                                            <span className="rounded-lg border border-white/10 bg-[#070B18]/65 px-3 py-2 text-[10px] font-medium text-slate-200 backdrop-blur-xl">
                                                {discovery.date}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* NASA DETAILS */}
                                <div className="relative flex min-w-0 flex-col justify-center p-5 sm:p-8 lg:p-10">
                                    <div className="flex items-center gap-2 text-cyan-300">
                                        <Rocket className="h-4 w-4" />
                                        <span className="text-[10px] font-bold tracking-[0.2em]">
                                            NASA ASTRONOMY
                                        </span>
                                    </div>

                                    <h3 className="mt-4 break-words text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                                        {discovery.title}
                                    </h3>

                                    <div className="mt-5 h-px w-16 bg-gradient-to-r from-cyan-300 to-violet-400" />

                                    {/* FORMATTED NASA EXPLANATION */}
                                    <div
                                        className="nasa-explanation mt-5 text-justify text-sm leading-7 text-slate-300 [&_p]:mb-3"
                                        dangerouslySetInnerHTML={{
                                            __html: safeExplanation,
                                        }}
                                    />

                                    {/* IMAGE CREDIT */}
                                    {discovery.credit && (
                                        <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-white/[0.07] pt-4 text-xs text-slate-500">
                                            <ImageIcon className="mr-1 h-3.5 w-3.5 text-cyan-300/70" />
                                            <span>Image credit:</span>

                                            {discovery.credit_url ? (
                                                <a
                                                    href={discovery.credit_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="font-semibold text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 transition hover:text-white hover:decoration-cyan-200"
                                                >
                                                    {discovery.credit}
                                                    <ArrowUpRight className="ml-1 inline h-3 w-3" />
                                                </a>
                                            ) : (
                                                <span className="font-medium text-slate-300">
                                                    {discovery.credit}
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    <div className="mt-7">
                                        <Link
                                            href="/discoveries"
                                            className="group/button inline-flex min-h-11 items-center gap-2 rounded-xl border border-cyan-300/20 bg-gradient-to-r from-cyan-300/10 to-violet-400/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:from-cyan-300/15 hover:to-violet-400/15"
                                        >
                                            Explore NASA Discoveries
                                            <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </article>
                    </section>
                </div>
            </main>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
