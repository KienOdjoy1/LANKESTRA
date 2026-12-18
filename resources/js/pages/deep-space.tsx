import { Head, Link } from '@inertiajs/react';
import AiAsk from '@/components/ai-ask';
import { useMemo, useState, useEffect } from 'react';
import {
    ArrowLeft,
    ArrowRight,
    ExternalLink,
    Image as ImageIcon,
    Orbit,
    Search,
    Sparkles,
    Telescope,
} from 'lucide-react';

interface SpaceImage {
    nasa_id: string;
    title: string;
    description: string;
    date_created: string | null;
    image_url: string;
    nasa_url: string;
    center: string;
    photographer: string | null;
}

interface SpaceCategory {
    id: string;
    name: string;
    eyebrow: string;
    description: string;
    images: SpaceImage[];
}

interface DeepSpaceProps {
    categories: SpaceCategory[];
}

const IMAGES_PER_PAGE = 6;

export default function DeepSpace({ categories = [] }: DeepSpaceProps) {
    const [activeCategory, setActiveCategory] = useState('nebulae');
    const [search, setSearch] = useState('');
    const [visibleCount, setVisibleCount] = useState(IMAGES_PER_PAGE);

    const selectedCategory = categories.find(
        (category) => category.id === activeCategory,
    );

    const allImages = useMemo(
        () => categories.flatMap((category) =>
            category.images.map((image) => ({
                ...image,
                categoryName: category.name,
            })),
        ),
        [categories],
    );

    const displayedImages = useMemo(() => {
        const images =
            activeCategory === 'all'
                ? allImages
                : allImages.filter((image) => {
                      const category = categories.find(
                          (item) => item.id === activeCategory,
                      );

                      return category?.images.some(
                          (item) => item.nasa_id === image.nasa_id,
                      );
                  });

        const keyword = search.trim().toLowerCase();

        if (!keyword) return images;

        return images.filter(
            (image) =>
                image.title.toLowerCase().includes(keyword) ||
                image.description.toLowerCase().includes(keyword) ||
                image.categoryName.toLowerCase().includes(keyword),
        );
    }, [activeCategory, allImages, categories, search]);

    // Reset the gallery whenever the category or search changes.
    useEffect(() => {
        setVisibleCount(IMAGES_PER_PAGE);
    }, [activeCategory, search]);

    const visibleImages = displayedImages.slice(0, visibleCount);

    const hasMoreImages = visibleCount < displayedImages.length;

    const heroImage =
        categories.find((category) => category.id === 'nebulae')
            ?.images?.[0]?.image_url;

    return (
        <>
            <Head title="Deep Space Explorer | LANKESTRA" />

            <main className="relative min-h-screen overflow-hidden bg-[#020511] text-white">
                {/* Background atmosphere */}
                <div className="pointer-events-none absolute -left-52 top-40 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[150px]" />
                <div className="pointer-events-none absolute -right-52 top-[700px] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[150px]" />

                <div className="relative z-10 mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
                    {/* Back navigation */}
                    <Link
                        href="/dashboard"
                        className="inline-flex items-center gap-2 text-sm text-orange-400 transition hover:text-orange-300"
                    >
                        <ArrowLeft size={16} />
                        Back to Dashboard
                    </Link>

                    {/* Hero */}
                    <section className="relative mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-[#080d20]">
                        {heroImage && (
                            <img
                                src={heroImage}
                                alt="NASA nebula photograph"
                                className="absolute inset-0 h-full w-full object-cover opacity-30"
                            />
                        )}

                        <div className="absolute inset-0 bg-gradient-to-r from-[#020511] via-[#020511]/90 to-[#020511]/40" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#020511] via-transparent to-transparent" />

                        <div className="relative z-10 px-7 py-20 sm:px-12 sm:py-28 lg:px-16">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-400/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-purple-200">
                                <Sparkles size={14} />
                                NASA POWERED EXPLORATION
                            </div>

                            <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-7xl">
                                Explore the
                                <span className="block bg-gradient-to-r from-purple-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
                                    Deep Space.
                                </span>
                            </h1>

                            <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                                Travel beyond our solar system and discover
                                extraordinary cosmic structures, distant
                                galaxies, mysterious black holes, and the
                                wonders of the universe through real NASA
                                imagery.
                            </p>

                            <a
                                href="#explore"
                                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-400"
                            >
                                Start Exploring
                                <ArrowRight size={17} />
                            </a>

                            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-7">
                                <div>
                                    <p className="text-2xl font-bold text-white">
                                        {categories.length}
                                    </p>
                                    <p className="mt-1 text-xs tracking-wider text-slate-400">
                                        COSMIC CATEGORIES
                                    </p>
                                </div>

                                <div>
                                    <p className="text-2xl font-bold text-white">
                                        {allImages.length}
                                    </p>
                                    <p className="mt-1 text-xs tracking-wider text-slate-400">
                                        NASA IMAGES LOADED
                                    </p>
                                </div>

                                <div>
                                    <p className="text-2xl font-bold text-white">
                                        NASA
                                    </p>
                                    <p className="mt-1 text-xs tracking-wider text-slate-400">
                                        OFFICIAL IMAGE SOURCE
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Introduction */}
                    <section className="py-16 text-center">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-400/10 text-purple-300">
                            <Telescope size={23} />
                        </div>

                        <p className="text-xs font-semibold tracking-[0.3em] text-purple-300">
                            BEYOND OUR SOLAR SYSTEM
                        </p>

                        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                            Discover the Unknown
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400">
                            From enormous stellar nurseries to galaxies
                            billions of light-years away, explore the
                            extraordinary objects that make up our universe.
                        </p>
                    </section>

                    {/* Category selector */}
                    <section id="explore" className="scroll-mt-10">
                        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                            <div>
                                <p className="text-xs font-semibold tracking-[0.25em] text-cyan-300">
                                    COSMIC DESTINATIONS
                                </p>

                                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                                    Choose Your Exploration
                                </h2>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-slate-400">
                                <Orbit size={15} className="text-purple-300" />
                                NASA Image and Video Library
                            </div>
                        </div>

                        <div className="mt-7 flex flex-wrap gap-2">
                            <button
                                onClick={() => setActiveCategory('all')}
                                className={`rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                                    activeCategory === 'all'
                                        ? 'border-orange-400 bg-orange-500 text-white'
                                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-orange-400/50'
                                }`}
                            >
                                All Categories
                            </button>

                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() =>
                                        setActiveCategory(category.id)
                                    }
                                    className={`rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                                        activeCategory === category.id
                                            ? 'border-orange-400 bg-orange-500 text-white'
                                            : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-orange-400/50'
                                    }`}
                                >
                                    {category.name}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Selected category introduction */}
                    {selectedCategory && (
                        <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
                            <p className="text-xs font-semibold tracking-[0.25em] text-cyan-300">
                                {selectedCategory.eyebrow}
                            </p>

                            <h3 className="mt-3 text-2xl font-bold">
                                {selectedCategory.name}
                            </h3>

                            <p className="mt-3 max-w-3xl text-justify text-sm leading-7 text-slate-400">
                                {selectedCategory.description}
                            </p>
                        </section>
                    )}

                    {/* Search */}
                    <section className="mt-9">
                        <div className="relative">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Search NASA images and discoveries..."
                                className="w-full rounded-xl border border-white/10 bg-[#080d20] py-4 pl-12 pr-5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/10"
                            />
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3">
                            <p className="text-xs text-slate-400">
                                Showing{' '}
                                <span className="font-bold text-white">
                                    {visibleImages.length}
                                </span>{' '}
                                of{' '}
                                <span className="font-bold text-white">
                                    {displayedImages.length}
                                </span>{' '}
                                NASA images
                            </p>

                            {search && (
                                <button
                                    onClick={() => setSearch('')}
                                    className="text-xs text-orange-400 hover:text-orange-300"
                                >
                                    Clear search
                                </button>
                            )}
                        </div>
                    </section>

                    {/* NASA gallery */}
                    <section className="mt-7 pb-16">
                        {visibleImages.length > 0 ? (
                            <>
                                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                    {visibleImages.map((image) => (
                                        <article
                                            key={`${image.categoryName}-${image.nasa_id}`}
                                            className="group overflow-hidden rounded-2xl border border-white/10 bg-[#080d20] transition duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:shadow-xl hover:shadow-purple-950/20"
                                        >
                                            <a
                                                href={image.nasa_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="relative block aspect-[4/3] overflow-hidden bg-[#050918]"
                                            >
                                                <img
                                                    src={image.image_url}
                                                    alt={image.title}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                                    onError={(event) => {
                                                        event.currentTarget.style.opacity = '0';
                                                    }}
                                                />

                                                <div className="absolute inset-0 bg-gradient-to-t from-[#020511]/70 via-transparent to-transparent opacity-70" />

                                                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#020511]/70 px-3 py-1.5 text-[10px] font-bold tracking-wider text-cyan-200 backdrop-blur">
                                                    {image.categoryName}
                                                </span>

                                                <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur transition group-hover:bg-orange-500">
                                                    <ExternalLink size={15} />
                                                </span>
                                            </a>

                                            <div className="p-5">
                                                <p className="text-[10px] font-semibold tracking-[0.2em] text-purple-300">
                                                    {image.center || 'NASA'}
                                                </p>

                                                <h3 className="mt-2 line-clamp-2 min-h-12 text-base font-bold leading-6 text-white">
                                                    {image.title}
                                                </h3>

                                                <p className="mt-3 line-clamp-4 min-h-24 text-justify text-xs leading-6 text-slate-400">
                                                    {image.description}
                                                </p>

                                                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                                                    <span className="text-[10px] text-slate-500">
                                                        {image.date_created
                                                            ? new Date(
                                                                  image.date_created,
                                                              ).toLocaleDateString(
                                                                  undefined,
                                                                  {
                                                                      year: 'numeric',
                                                                      month: 'short',
                                                                      day: 'numeric',
                                                                  },
                                                              )
                                                            : 'NASA ARCHIVE'}
                                                    </span>

                                                    <a
                                                        href={image.nasa_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 transition hover:text-orange-300"
                                                    >
                                                        View Source
                                                        <ArrowRight size={13} />
                                                    </a>
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>

                                {hasMoreImages && (
                                    <div className="mt-10 flex flex-col items-center">
                                        <p className="mb-4 text-xs text-slate-400">
                                            {displayedImages.length - visibleImages.length} more images available
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setVisibleCount((current) =>
                                                    Math.min(
                                                        current + IMAGES_PER_PAGE,
                                                        displayedImages.length,
                                                    ),
                                                )
                                            }
                                            className="inline-flex items-center gap-3 rounded-xl border border-purple-400/30 bg-purple-500/10 px-7 py-3.5 text-sm font-bold text-purple-200 transition hover:-translate-y-1 hover:border-purple-300/60 hover:bg-purple-500/20"
                                        >
                                            Load More Images
                                            <ArrowRight size={17} />
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
                                <ImageIcon
                                    size={34}
                                    className="mx-auto text-slate-500"
                                />

                                <h3 className="mt-5 text-lg font-bold">
                                    No NASA Images Found
                                </h3>

                                <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-400">
                                    {search
                                        ? 'Try another search term or select a different category.'
                                        : 'NASA images are temporarily unavailable for this category. Please try again later.'}
                                </p>

                                {search && (
                                    <button
                                        onClick={() => setSearch('')}
                                        className="mt-5 rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-orange-400"
                                    >
                                        Clear Search
                                    </button>
                                )}
                            </div>
                        )}
                    </section>

                    {/* Closing section */}
                    <section className="mb-10 rounded-3xl border border-purple-400/20 bg-gradient-to-br from-purple-950/40 via-[#080d20] to-blue-950/30 px-7 py-12 text-center sm:px-12">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-400/10 text-purple-300">
                            <Sparkles size={23} />
                        </div>

                        <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
                            The Universe Has More to Reveal.
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
                            Every image is a glimpse into the vastness of
                            space. Keep exploring and discover the wonders
                            that lie beyond our world.
                        </p>

                        <a
                            href="#explore"
                            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-orange-400 transition hover:text-orange-300"
                        >
                            Explore More
                            <ArrowRight size={16} />
                        </a>
                    </section>

                    <footer className="border-t border-white/10 py-8 text-center">
                        <p className="text-xs tracking-[0.25em] text-slate-500">
                            POWERED BY NASA IMAGE AND VIDEO LIBRARY
                        </p>

                        <p className="mt-3 text-xs tracking-[0.2em] text-purple-300/70">
                            THE UNIVERSE IS YOURS TO DISCOVER
                        </p>
                    </footer>
                </div>
            </main>

            <AiAsk />
        </>
    );
}
