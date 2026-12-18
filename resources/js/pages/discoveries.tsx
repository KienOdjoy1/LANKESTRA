
import { Head, Link } from '@inertiajs/react';
import DOMPurify from 'dompurify';
import AiAsk from '@/components/ai-ask';

interface Discovery {
    title: string;
    date: string | null;
    explanation: string | null;
    url: string | null;
    hdurl: string | null;
    media_type: string;
    credit?: string | null;
}

interface Asteroid {
    id: string | null;
    name: string;
    absolute_magnitude: number | null;
    diameter_min_km: number | null;
    diameter_max_km: number | null;
    is_potentially_hazardous: boolean;
    approach_date: string | null;
    velocity_kph: string | null;
    miss_distance_km: string | null;
}

interface EarthImage {
    identifier: string;
    caption: string;
    date: string;
    image_url: string;
}

interface Exoplanet {
    name: string;
    host_star: string | null;
    discovery_method: string | null;
    discovery_year: number | null;
    radius_earth: number | null;
    mass_earth: number | null;
    orbital_period_days: number | null;
}

interface NasaImage {
    nasa_id: string | null;
    title: string;
    description: string | null;
    date_created: string | null;
    image_url: string | null;
}

interface Props {
    discovery: Discovery;
    asteroids: Asteroid[];
    earthImages: EarthImage[];
    exoplanets: Exoplanet[];
    nasaImages: NasaImage[];
}

/**
 * Normalize NASA HTML content before sanitizing it.
 * Handles Markdown-style URLs inside href attributes
 * and escaped HTML tags.
 */
function normalizeNasaHtml(value: string): string {
    return value
        .replace(/\\([<>])/g, '$1')
        .replace(
            /href="\[(https?:\/\/[^\]]+)\]\((https?:\/\/[^)]+)\)"/g,
            'href="$2"',
        )
        .replace(
            /href='\[(https?:\/\/[^\]]+)\]\((https?:\/\/[^)]+)\)'/g,
            'href="$2"',
        );
}

/**
 * Safely render NASA-provided rich HTML.
 */
function sanitizeNasaHtml(value: string | null | undefined): string {
    if (!value) {
        return '';
    }

    return DOMPurify.sanitize(normalizeNasaHtml(value), {
        ALLOWED_TAGS: [
            'a',
            'strong',
            'b',
            'em',
            'i',
            'br',
            'p',
            'ul',
            'ol',
            'li',
            'span',
            'sup',
            'sub',
        ],
        ALLOWED_ATTR: ['href', 'target', 'rel'],
        ALLOW_DATA_ATTR: false,
    });
}

function SectionHeading({
    eyebrow,
    title,
    description,
}: {
    eyebrow: string;
    title: string;
    description: string;
}) {
    return (
        <div className="mb-7">
            <p className="text-xs font-bold tracking-[0.24em] text-orange-300">
                {eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
                {title}
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                {description}
            </p>
        </div>
    );
}

function EmptyState({ message }: { message: string }) {
    return (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-slate-400">
            {message}
        </div>
    );
}

export default function Discoveries({
    discovery,
    asteroids = [],
    earthImages = [],
    exoplanets = [],
    nasaImages = [],
}: Props) {
    const isImage = discovery?.media_type === 'image';
    const mediaUrl = discovery?.hdurl || discovery?.url;

    const safeExplanation = sanitizeNasaHtml(
        discovery?.explanation || 'No explanation is currently available.',
    );

    const safeCredit = sanitizeNasaHtml(discovery?.credit);

    return (
        <>
            <Head title="Discoveries | LANKESTRA" />

            <main className="relative min-h-screen overflow-hidden bg-[#020511] px-5 py-8 text-white sm:px-8">
                <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-orange-500/10 blur-[140px]" />

                <div className="pointer-events-none absolute -right-40 top-[700px] h-[30rem] w-[30rem] rounded-full bg-purple-600/10 blur-[150px]" />

                <div className="pointer-events-none absolute left-1/3 top-[1500px] h-96 w-96 rounded-full bg-cyan-500/[0.07] blur-[140px]" />

                <div className="relative z-10 mx-auto max-w-7xl">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm text-orange-400 transition hover:text-orange-300"
                    >
                        <span>←</span>
                        Back to Home
                    </Link>

                    {/* HERO */}
                    <section className="py-20 text-center sm:py-24">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-orange-200">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
                            LIVE NASA SPACE DATA
                        </div>

                        <h1 className="text-5xl font-black tracking-tight sm:text-7xl">
                            Discover the{' '}
                            <span className="bg-gradient-to-r from-orange-300 via-pink-300 to-purple-400 bg-clip-text text-transparent">
                                Universe
                            </span>
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                            Explore real astronomy images, near-Earth asteroids,
                            our planet from space, and worlds beyond our Solar System.
                            Powered by NASA and the NASA Exoplanet Archive.
                        </p>

                        <div className="mt-9 flex flex-wrap justify-center gap-3 text-xs font-semibold text-slate-300">
                            {[
                                'APOD',
                                'NEOWS',
                                'EPIC',
                                'EXOPLANET ARCHIVE',
                                'NASA IMAGE LIBRARY',
                            ].map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </section>

                    {/* 01 - ASTRONOMY PICTURE OF THE DAY */}
                    <section className="mb-20 overflow-hidden rounded-3xl border border-purple-400/20 bg-white/[0.035] shadow-[0_20px_80px_rgba(100,70,180,0.12)]">
                        <div className="border-b border-white/10 px-6 py-6 sm:px-9">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span className="text-xs font-bold tracking-[0.2em] text-orange-300">
                                    01 / ASTRONOMY PICTURE OF THE DAY
                                </span>

                                {discovery?.date && (
                                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                                        {discovery.date}
                                    </span>
                                )}
                            </div>

                            <h2 className="mt-5 text-2xl font-bold sm:text-4xl">
                                {discovery?.title || 'Discover the Wonders of Space'}
                            </h2>
                        </div>

                        <div className="p-5 sm:p-9">
                            {mediaUrl && isImage ? (
                                <a
                                    href={mediaUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group block overflow-hidden rounded-2xl border border-white/10 bg-black"
                                >
                                    <img
                                        src={mediaUrl}
                                        alt={discovery.title}
                                        className="mx-auto max-h-[650px] w-full object-contain transition duration-500 group-hover:scale-[1.01]"
                                    />
                                </a>
                            ) : mediaUrl &&
                              ['video', 'iframe'].includes(discovery.media_type) ? (
                                <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                                    <iframe
                                        src={mediaUrl}
                                        title={discovery.title}
                                        className="aspect-video w-full"
                                        allowFullScreen
                                        loading="lazy"
                                    />
                                </div>
                            ) : (
                                <EmptyState message="The featured NASA media is temporarily unavailable. Other live data sections may still be available below." />
                            )}

                            <div className="mt-8">
                                <h3 className="mb-3 text-lg font-bold">
                                    About This Discovery
                                </h3>

                                <div
                                    className="space-y-4 text-justify text-sm leading-8 text-slate-300 [&_a]:font-medium [&_a]:text-orange-300 [&_a]:underline [&_a]:decoration-orange-300/40 [&_a]:underline-offset-4 [&_a:hover]:text-orange-200 [&_strong]:font-bold [&_strong]:text-white [&_em]:italic [&_p]:mb-4"
                                    dangerouslySetInnerHTML={{
                                        __html: safeExplanation,
                                    }}
                                />

                                {/* IMAGE CREDIT */}
                                {safeCredit && (
                                    <div className="mt-4 text-xs text-slate-500">
                                        <span className="mr-1">
                                            Image credit:
                                        </span>

                                        <span
                                            className="[&_a]:font-medium [&_a]:text-orange-300 [&_a]:underline [&_a]:decoration-orange-300/40 [&_a]:underline-offset-4 [&_a:hover]:text-orange-200"
                                            dangerouslySetInnerHTML={{
                                                __html: safeCredit,
                                            }}
                                        />
                                    </div>
                                )}

                                {discovery?.url && (
                                    <a
                                        href={discovery.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-6 inline-flex rounded-xl bg-gradient-to-r from-orange-500 to-pink-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                                    >
                                        Read on NASA ↗
                                    </a>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* 02 - NEAR EARTH OBJECTS */}
                    <section className="mb-20">
                        <SectionHeading
                            eyebrow="02 / NEAR-EARTH OBJECTS"
                            title="Asteroids Near Earth"
                            description="Track asteroids making close approaches to Earth over the coming days, including their estimated size, speed, and distance."
                        />

                        {asteroids.length ? (
                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                {asteroids.map((asteroid) => (
                                    <article
                                        key={asteroid.id ?? asteroid.name}
                                        className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-orange-300/30 hover:bg-white/[0.055]"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="text-3xl">☄️</div>

                                            <span
                                                className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-wider ${
                                                    asteroid.is_potentially_hazardous
                                                        ? 'bg-red-500/15 text-red-300'
                                                        : 'bg-emerald-500/10 text-emerald-300'
                                                }`}
                                            >
                                                {asteroid.is_potentially_hazardous
                                                    ? 'POTENTIALLY HAZARDOUS'
                                                    : 'NOT CLASSIFIED HAZARDOUS'}
                                            </span>
                                        </div>

                                        <h3 className="mt-4 text-lg font-bold">
                                            {asteroid.name}
                                        </h3>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Close approach:{' '}
                                            {asteroid.approach_date || 'Date unavailable'}
                                        </p>

                                        <div className="mt-5 grid grid-cols-2 gap-3">
                                            <div className="rounded-xl bg-black/20 p-3">
                                                <p className="text-[10px] uppercase tracking-wider text-slate-500">
                                                    Estimated diameter
                                                </p>

                                                <p className="mt-1 text-sm font-semibold text-slate-200">
                                                    {asteroid.diameter_min_km != null &&
                                                    asteroid.diameter_max_km != null
                                                        ? `${Number(asteroid.diameter_min_km).toFixed(3)}–${Number(asteroid.diameter_max_km).toFixed(3)} km`
                                                        : 'Unavailable'}
                                                </p>
                                            </div>

                                            <div className="rounded-xl bg-black/20 p-3">
                                                <p className="text-[10px] uppercase tracking-wider text-slate-500">
                                                    Velocity
                                                </p>

                                                <p className="mt-1 text-sm font-semibold text-slate-200">
                                                    {asteroid.velocity_kph
                                                        ? `${Number(asteroid.velocity_kph).toLocaleString(undefined, { maximumFractionDigits: 0 })} km/h`
                                                        : 'Unavailable'}
                                                </p>
                                            </div>
                                        </div>

                                        <p className="mt-4 text-xs text-slate-500">
                                            Miss distance:{' '}
                                            {asteroid.miss_distance_km
                                                ? `${Number(asteroid.miss_distance_km).toLocaleString(undefined, { maximumFractionDigits: 0 })} km`
                                                : 'Unavailable'}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <EmptyState message="Asteroid data is temporarily unavailable. Please refresh later." />
                        )}
                    </section>

                    {/* 03 - EARTH FROM DEEP SPACE */}
                    <section className="mb-20">
                        <SectionHeading
                            eyebrow="03 / EARTH FROM DEEP SPACE"
                            title="Our Living Blue Planet"
                            description="See recent natural-color images of Earth captured by the EPIC camera aboard NOAA's DSCOVR spacecraft."
                        />

                        {earthImages.length ? (
                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                {earthImages.map((image) => (
                                    <a
                                        key={image.identifier}
                                        href={image.image_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]"
                                    >
                                        <div className="aspect-square overflow-hidden bg-black">
                                            <img
                                                src={image.image_url}
                                                alt={image.caption}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                            />
                                        </div>

                                        <div className="p-4">
                                            <p className="text-sm font-semibold text-white">
                                                Earth — {image.date.slice(0, 10)}
                                            </p>

                                            <p className="mt-1 line-clamp-2 text-justify text-xs leading-5 text-slate-400">
                                                {image.caption}
                                            </p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        ) : (
                            <EmptyState message="Recent EPIC Earth imagery is temporarily unavailable." />
                        )}
                    </section>

                    {/* 04 - EXOPLANETS */}
                    <section className="mb-20">
                        <SectionHeading
                            eyebrow="04 / WORLDS BEYOND OUR SUN"
                            title="Explore Exoplanets"
                            description="Discover confirmed planets orbiting stars beyond our Solar System, using data from the NASA Exoplanet Archive."
                        />

                        {exoplanets.length ? (
                            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]">
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[760px] text-left text-sm">
                                        <thead className="bg-white/[0.05] text-[10px] uppercase tracking-[0.16em] text-slate-400">
                                            <tr>
                                                <th className="px-5 py-4">Planet</th>
                                                <th className="px-5 py-4">Host star</th>
                                                <th className="px-5 py-4">Discovered</th>
                                                <th className="px-5 py-4">Radius (Earth)</th>
                                                <th className="px-5 py-4">Orbital period</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {exoplanets.map((planet) => (
                                                <tr
                                                    key={planet.name}
                                                    className="border-t border-white/[0.07] text-slate-300"
                                                >
                                                    <td className="px-5 py-4 font-semibold text-white">
                                                        {planet.name}
                                                    </td>

                                                    <td className="px-5 py-4">
                                                        {planet.host_star || '—'}
                                                    </td>

                                                    <td className="px-5 py-4">
                                                        {planet.discovery_year || '—'}
                                                    </td>

                                                    <td className="px-5 py-4">
                                                        {planet.radius_earth != null
                                                            ? Number(planet.radius_earth).toFixed(2)
                                                            : '—'}
                                                    </td>

                                                    <td className="px-5 py-4">
                                                        {planet.orbital_period_days != null
                                                            ? `${Number(planet.orbital_period_days).toFixed(2)} days`
                                                            : '—'}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ) : (
                            <EmptyState message="Exoplanet Archive data is temporarily unavailable." />
                        )}

                        <p className="mt-3 text-xs text-slate-500">
                            Data source: NASA Exoplanet Archive, Planetary Systems Composite Parameters table.
                        </p>
                    </section>

                    {/* 05 - NASA IMAGE LIBRARY */}
                    <section className="mb-20">
                        <SectionHeading
                            eyebrow="05 / NASA IMAGE & VIDEO LIBRARY"
                            title="A Gallery of the Cosmos"
                            description="Browse imagery from NASA missions, observatories, and space exploration programs."
                        />

                        {nasaImages.length ? (
                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                {nasaImages.map((image) => (
                                    <a
                                        key={image.nasa_id ?? image.title}
                                        href={image.image_url ?? '#'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]"
                                    >
                                        <div className="aspect-[4/3] overflow-hidden bg-black">
                                            {image.image_url && (
                                                <img
                                                    src={image.image_url}
                                                    alt={image.title}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                                />
                                            )}
                                        </div>

                                        <div className="p-4">
                                            <h3 className="line-clamp-2 text-sm font-bold text-white">
                                                {image.title}
                                            </h3>

                                            {image.date_created && (
                                                <p className="mt-2 text-[11px] text-orange-300">
                                                    {image.date_created.slice(0, 10)}
                                                </p>
                                            )}

                                            {image.description && (
                                                <p className="mt-2 line-clamp-3 text-justify text-xs leading-5 text-slate-400">
                                                    {image.description}
                                                </p>
                                            )}
                                        </div>
                                    </a>
                                ))}
                            </div>
                        ) : (
                            <EmptyState message="NASA Image Library results are temporarily unavailable." />
                        )}
                    </section>

                    {/* FOOTER */}
                    <footer className="border-t border-white/10 py-8 text-center text-xs tracking-widest text-slate-500">
                        THE UNIVERSE IS YOURS TO DISCOVER

                        <p className="mt-3 tracking-normal text-slate-600">
                            Astronomy data provided by NASA and the NASA Exoplanet Archive.
                        </p>
                    </footer>
                </div>
            </main>

            <AiAsk />
        </>
    );
}
