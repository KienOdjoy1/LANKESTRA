
import { FormEvent, useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    Bookmark,
    ExternalLink,
    ImagePlus,
    Pencil,
    Plus,
    Search,
    Trash2,
    X,
} from 'lucide-react';

type Favorite = {
    id: number;
    type: string;
    external_id: string | null;
    title: string;
    description: string | null;
    image_url: string | null;
    source_url: string | null;
    created_at: string;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type Paginated<T> = {
    data: T[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
};

type Props = {
    favorites: Paginated<Favorite>;
};

type FavoriteForm = {
    type: string;
    external_id: string;
    title: string;
    description: string;
    image_url: string;
    source_url: string;
};

const emptyForm: FavoriteForm = {
    type: 'discovery',
    external_id: '',
    title: '',
    description: '',
    image_url: '',
    source_url: '',
};

export default function Favorites({ favorites }: Props) {
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [search, setSearch] = useState('');

    const form = useForm<FavoriteForm>(emptyForm);

    const filteredFavorites = favorites.data.filter((favorite) =>
        `${favorite.title} ${favorite.type} ${favorite.description ?? ''}`
            .toLowerCase()
            .includes(search.toLowerCase()),
    );

    const openCreate = () => {
        setEditingId(null);
        form.clearErrors();
        form.setData(emptyForm);
        setShowForm(true);
    };

    const openEdit = (favorite: Favorite) => {
        setEditingId(favorite.id);
        form.clearErrors();
        form.setData({
            type: favorite.type,
            external_id: favorite.external_id ?? '',
            title: favorite.title,
            description: favorite.description ?? '',
            image_url: favorite.image_url ?? '',
            source_url: favorite.source_url ?? '',
        });
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const closeForm = () => {
        setShowForm(false);
        setEditingId(null);
        form.reset();
        form.clearErrors();
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (editingId) {
            form.put(`/favorites/${editingId}`, {
                onSuccess: closeForm,
            });
        } else {
            form.post('/favorites', {
                onSuccess: closeForm,
            });
        }
    };

    const deleteFavorite = (id: number) => {
        if (window.confirm('Remove this item from your favorites?')) {
            router.delete(`/favorites/${id}`);
        }
    };

    return (
        <>
            <Head title="My Favorites | LANKESTRA" />

            <main className="min-h-screen bg-[#070B18] px-5 py-10 text-white sm:px-8 lg:px-10">
                <div className="mx-auto max-w-[1400px]">
                    <Link
                        href="/dashboard"
                        className="mb-7 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-orange-300"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Dashboard
                    </Link>

                    <section className="relative mb-8 overflow-hidden rounded-[28px] border border-orange-300/10 bg-gradient-to-br from-[#21182B] via-[#15182B] to-[#0D1425] p-7 sm:p-10">
                        <div className="pointer-events-none absolute -right-10 -top-20 size-72 rounded-full bg-orange-500/10 blur-[100px]" />

                        <div className="relative flex flex-wrap items-center justify-between gap-6">
                            <div>
                                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-300/20 bg-orange-300/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-orange-200">
                                    <Bookmark className="size-3.5" />
                                    YOUR PERSONAL COLLECTION
                                </div>

                                <h1 className="text-3xl font-bold sm:text-4xl">
                                    My Favorites
                                </h1>

                                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                                    Keep the astronomical objects and discoveries
                                    you want to revisit in one personal collection.
                                </p>
                            </div>

                            <div className="flex size-16 items-center justify-center rounded-2xl border border-orange-300/20 bg-orange-400/10 text-orange-300">
                                <Bookmark className="size-8" />
                            </div>
                        </div>
                    </section>

                    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <p className="text-2xl font-bold">{favorites.total}</p>
                            <p className="text-xs text-slate-500">Saved favorites</p>
                        </div>

                        <button
                            type="button"
                            onClick={openCreate}
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-400 to-rose-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5"
                        >
                            <Plus className="size-4" />
                            Add Favorite
                        </button>
                    </div>

                    {showForm && (
                        <section className="mb-8 rounded-2xl border border-orange-300/20 bg-[#111A2D] p-6 sm:p-8">
                            <div className="mb-6 flex items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-xl font-bold">
                                        {editingId ? 'Edit Favorite' : 'Add a Favorite'}
                                    </h2>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Enter the details of the item you want to save.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={closeForm}
                                    className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                                >
                                    <X className="size-5" />
                                </button>
                            </div>

                            <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                                        Category
                                    </label>
                                    <select
                                        value={form.data.type}
                                        onChange={(e) => form.setData('type', e.target.value)}
                                        className="w-full rounded-xl border border-white/10 bg-[#0A1121] px-4 py-3 text-sm text-white outline-none focus:border-orange-400"
                                    >
                                        <option value="discovery">Discovery</option>
                                        <option value="planet">Planet</option>
                                        <option value="moon">Moon</option>
                                        <option value="asteroid">Asteroid</option>
                                        <option value="exoplanet">Exoplanet</option>
                                        <option value="deep-space">Deep Space</option>
                                        <option value="other">Other</option>
                                    </select>
                                    {form.errors.type && <p className="mt-1 text-xs text-rose-400">{form.errors.type}</p>}
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                                        Item ID (optional)
                                    </label>
                                    <input
                                        value={form.data.external_id}
                                        onChange={(e) => form.setData('external_id', e.target.value)}
                                        placeholder="NASA ID or reference ID"
                                        className="w-full rounded-xl border border-white/10 bg-[#0A1121] px-4 py-3 text-sm text-white outline-none focus:border-orange-400"
                                    />
                                    {form.errors.external_id && <p className="mt-1 text-xs text-rose-400">{form.errors.external_id}</p>}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                                        Title
                                    </label>
                                    <input
                                        required
                                        value={form.data.title}
                                        onChange={(e) => form.setData('title', e.target.value)}
                                        placeholder="Enter a title"
                                        className="w-full rounded-xl border border-white/10 bg-[#0A1121] px-4 py-3 text-sm text-white outline-none focus:border-orange-400"
                                    />
                                    {form.errors.title && <p className="mt-1 text-xs text-rose-400">{form.errors.title}</p>}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                                        Description
                                    </label>
                                    <textarea
                                        rows={4}
                                        value={form.data.description}
                                        onChange={(e) => form.setData('description', e.target.value)}
                                        placeholder="Add a short description..."
                                        className="w-full resize-y rounded-xl border border-white/10 bg-[#0A1121] px-4 py-3 text-sm text-white outline-none focus:border-orange-400"
                                    />
                                    {form.errors.description && <p className="mt-1 text-xs text-rose-400">{form.errors.description}</p>}
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                                        Image URL (optional)
                                    </label>
                                    <input
                                        type="url"
                                        value={form.data.image_url}
                                        onChange={(e) => form.setData('image_url', e.target.value)}
                                        placeholder="https://..."
                                        className="w-full rounded-xl border border-white/10 bg-[#0A1121] px-4 py-3 text-sm text-white outline-none focus:border-orange-400"
                                    />
                                    {form.errors.image_url && <p className="mt-1 text-xs text-rose-400">{form.errors.image_url}</p>}
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                                        Source URL (optional)
                                    </label>
                                    <input
                                        type="url"
                                        value={form.data.source_url}
                                        onChange={(e) => form.setData('source_url', e.target.value)}
                                        placeholder="https://..."
                                        className="w-full rounded-xl border border-white/10 bg-[#0A1121] px-4 py-3 text-sm text-white outline-none focus:border-orange-400"
                                    />
                                    {form.errors.source_url && <p className="mt-1 text-xs text-rose-400">{form.errors.source_url}</p>}
                                </div>

                                <div className="flex flex-wrap gap-3 md:col-span-2">
                                    <button
                                        type="submit"
                                        disabled={form.processing}
                                        className="rounded-xl bg-gradient-to-r from-orange-400 to-rose-400 px-6 py-3 text-sm font-bold text-slate-950 disabled:opacity-50"
                                    >
                                        {form.processing ? 'Saving...' : editingId ? 'Save Changes' : 'Add to Favorites'}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={closeForm}
                                        className="rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </section>
                    )}

                    <div className="mb-6">
                        <div className="relative max-w-md">
                            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search your favorites..."
                                className="w-full rounded-xl border border-white/10 bg-[#111A2D] py-3 pl-11 pr-4 text-sm text-white outline-none focus:border-orange-400"
                            />
                        </div>
                    </div>

                    {filteredFavorites.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-white/10 bg-[#0D1526] px-6 py-16 text-center">
                            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-orange-400/10 text-orange-300">
                                <ImagePlus className="size-7" />
                            </div>
                            <h2 className="mt-5 text-lg font-bold">
                                {search ? 'No matching favorites' : 'Your collection is empty'}
                            </h2>
                            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                                {search
                                    ? 'Try another search term.'
                                    : 'Save planets, discoveries, and other astronomical objects to build your personal collection.'}
                            </p>
                            {!search && (
                                <button
                                    type="button"
                                    onClick={openCreate}
                                    className="mt-6 rounded-xl bg-orange-400 px-5 py-3 text-sm font-bold text-slate-950"
                                >
                                    Add Your First Favorite
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {filteredFavorites.map((favorite) => (
                                <article
                                    key={favorite.id}
                                    className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111A2D] transition hover:-translate-y-1 hover:border-orange-300/30"
                                >
                                    {favorite.image_url ? (
                                        <img
                                            src={favorite.image_url}
                                            alt={favorite.title}
                                            className="h-48 w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-40 items-center justify-center bg-gradient-to-br from-orange-500/10 via-violet-500/10 to-blue-500/10">
                                            <Bookmark className="size-12 text-orange-300/60" />
                                        </div>
                                    )}

                                    <div className="p-5">
                                        <div className="mb-3 flex items-center justify-between gap-3">
                                            <span className="rounded-full border border-orange-300/15 bg-orange-300/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-200">
                                                {favorite.type.replace('-', ' ')}
                                            </span>
                                            <span className="text-[10px] text-slate-500">
                                                {new Date(favorite.created_at).toLocaleDateString()}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-bold">{favorite.title}</h3>
                                        <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">
                                            {favorite.description || 'No description provided.'}
                                        </p>

                                        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                                            {favorite.source_url ? (
                                                <a
                                                    href={favorite.source_url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                                                >
                                                    Open source <ExternalLink className="size-3.5" />
                                                </a>
                                            ) : (
                                                <span className="text-xs text-slate-600">Saved item</span>
                                            )}

                                            <div className="flex gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEdit(favorite)}
                                                    aria-label="Edit favorite"
                                                    className="rounded-lg border border-white/10 p-2 text-slate-400 hover:border-orange-300/30 hover:text-orange-300"
                                                >
                                                    <Pencil className="size-4" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => deleteFavorite(favorite.id)}
                                                    aria-label="Delete favorite"
                                                    className="rounded-lg border border-white/10 p-2 text-slate-400 hover:border-rose-400/30 hover:text-rose-400"
                                                >
                                                    <Trash2 className="size-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}

                    {favorites.last_page > 1 && (
                        <div className="mt-8 flex flex-wrap justify-center gap-2">
                            {favorites.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url ?? '#'}
                                    preserveScroll
                                    className={`rounded-lg px-3 py-2 text-xs ${
                                        link.active
                                            ? 'bg-orange-400 font-bold text-slate-950'
                                            : link.url
                                              ? 'border border-white/10 text-slate-300 hover:bg-white/5'
                                              : 'cursor-not-allowed text-slate-700'
                                    }`}
                                >
                                    <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}
