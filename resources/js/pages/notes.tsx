
import { FormEvent, useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    FileText,
    NotebookPen,
    Pencil,
    Plus,
    Search,
    Trash2,
    X,
} from 'lucide-react';

type Note = {
    id: number;
    title: string;
    content: string;
    category: string | null;
    created_at: string;
    updated_at: string;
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
    notes: Paginated<Note>;
};

type NoteForm = {
    title: string;
    content: string;
    category: string;
};

const emptyForm: NoteForm = {
    title: '',
    content: '',
    category: 'General',
};

export default function Notes({ notes }: Props) {
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [search, setSearch] = useState('');

    const form = useForm<NoteForm>(emptyForm);

    const filteredNotes = notes.data.filter((note) =>
        `${note.title} ${note.content} ${note.category ?? ''}`
            .toLowerCase()
            .includes(search.toLowerCase()),
    );

    const openCreate = () => {
        setEditingId(null);
        form.clearErrors();
        form.setData(emptyForm);
        setShowForm(true);
    };

    const openEdit = (note: Note) => {
        setEditingId(note.id);
        form.clearErrors();
        form.setData({
            title: note.title,
            content: note.content,
            category: note.category ?? 'General',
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
            form.put(`/notes/${editingId}`, {
                onSuccess: closeForm,
            });
        } else {
            form.post('/notes', {
                onSuccess: closeForm,
            });
        }
    };

    const deleteNote = (id: number) => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            router.delete(`/notes/${id}`);
        }
    };

    return (
        <>
            <Head title="My Notes | LANKESTRA" />

            <main className="min-h-screen bg-[#070B18] px-5 py-10 text-white sm:px-8 lg:px-10">
                <div className="mx-auto max-w-[1400px]">
                    <Link
                        href="/dashboard"
                        className="mb-7 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-violet-300"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Dashboard
                    </Link>

                    <section className="relative mb-8 overflow-hidden rounded-[28px] border border-violet-300/10 bg-gradient-to-br from-[#1A1832] via-[#11182B] to-[#0D1425] p-7 sm:p-10">
                        <div className="pointer-events-none absolute -right-10 -top-20 size-72 rounded-full bg-violet-500/10 blur-[100px]" />

                        <div className="relative flex flex-wrap items-center justify-between gap-6">
                            <div>
                                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-violet-200">
                                    <NotebookPen className="size-3.5" />
                                    YOUR PERSONAL SPACE JOURNAL
                                </div>

                                <h1 className="text-3xl font-bold sm:text-4xl">
                                    My Notes
                                </h1>

                                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                                    Write down your thoughts, observations, and
                                    interesting things you learn while exploring
                                    the universe.
                                </p>
                            </div>

                            <div className="flex size-16 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-300">
                                <NotebookPen className="size-8" />
                            </div>
                        </div>
                    </section>

                    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <p className="text-2xl font-bold">{notes.total}</p>
                            <p className="text-xs text-slate-500">Saved notes</p>
                        </div>

                        <button
                            type="button"
                            onClick={openCreate}
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-400 to-blue-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5"
                        >
                            <Plus className="size-4" />
                            Create Note
                        </button>
                    </div>

                    {showForm && (
                        <section className="mb-8 rounded-2xl border border-violet-300/20 bg-[#111A2D] p-6 sm:p-8">
                            <div className="mb-6 flex items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-xl font-bold">
                                        {editingId ? 'Edit Note' : 'Create a Note'}
                                    </h2>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Your notes are saved to your account.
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

                            <form onSubmit={submit} className="grid gap-5">
                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                                        Note Title
                                    </label>
                                    <input
                                        required
                                        value={form.data.title}
                                        onChange={(e) => form.setData('title', e.target.value)}
                                        placeholder="Give your note a title"
                                        className="w-full rounded-xl border border-white/10 bg-[#0A1121] px-4 py-3 text-sm text-white outline-none focus:border-violet-400"
                                    />
                                    {form.errors.title && <p className="mt-1 text-xs text-rose-400">{form.errors.title}</p>}
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                                        Category
                                    </label>
                                    <select
                                        value={form.data.category}
                                        onChange={(e) => form.setData('category', e.target.value)}
                                        className="w-full rounded-xl border border-white/10 bg-[#0A1121] px-4 py-3 text-sm text-white outline-none focus:border-violet-400"
                                    >
                                        <option value="General">General</option>
                                        <option value="Solar System">Solar System</option>
                                        <option value="Deep Space">Deep Space</option>
                                        <option value="Discoveries">Discoveries</option>
                                        <option value="Research">Research</option>
                                        <option value="Questions">Questions</option>
                                    </select>
                                    {form.errors.category && <p className="mt-1 text-xs text-rose-400">{form.errors.category}</p>}
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                                        Note Content
                                    </label>
                                    <textarea
                                        required
                                        rows={8}
                                        value={form.data.content}
                                        onChange={(e) => form.setData('content', e.target.value)}
                                        placeholder="Write your thoughts, observations, or things you learned..."
                                        className="w-full resize-y rounded-xl border border-white/10 bg-[#0A1121] px-4 py-3 text-sm leading-7 text-white outline-none focus:border-violet-400"
                                    />
                                    {form.errors.content && <p className="mt-1 text-xs text-rose-400">{form.errors.content}</p>}
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    <button
                                        type="submit"
                                        disabled={form.processing}
                                        className="rounded-xl bg-gradient-to-r from-violet-400 to-blue-400 px-6 py-3 text-sm font-bold text-slate-950 disabled:opacity-50"
                                    >
                                        {form.processing ? 'Saving...' : editingId ? 'Save Changes' : 'Save Note'}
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
                                placeholder="Search your notes..."
                                className="w-full rounded-xl border border-white/10 bg-[#111A2D] py-3 pl-11 pr-4 text-sm text-white outline-none focus:border-violet-400"
                            />
                        </div>
                    </div>

                    {filteredNotes.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-white/10 bg-[#0D1526] px-6 py-16 text-center">
                            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-300">
                                <FileText className="size-7" />
                            </div>
                            <h2 className="mt-5 text-lg font-bold">
                                {search ? 'No matching notes' : 'Your notes are empty'}
                            </h2>
                            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                                {search
                                    ? 'Try another search term.'
                                    : 'Create your first note to keep track of your space exploration journey.'}
                            </p>
                            {!search && (
                                <button
                                    type="button"
                                    onClick={openCreate}
                                    className="mt-6 rounded-xl bg-violet-400 px-5 py-3 text-sm font-bold text-slate-950"
                                >
                                    Create Your First Note
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {filteredNotes.map((note) => (
                                <article
                                    key={note.id}
                                    className="flex min-h-[260px] flex-col rounded-2xl border border-white/10 bg-[#111A2D] p-6 transition hover:-translate-y-1 hover:border-violet-300/30"
                                >
                                    <div className="mb-4 flex items-center justify-between gap-3">
                                        <span className="rounded-full border border-violet-300/15 bg-violet-300/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-200">
                                            {note.category || 'General'}
                                        </span>
                                        <span className="text-[10px] text-slate-500">
                                            {new Date(note.updated_at).toLocaleDateString()}
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-bold">{note.title}</h3>
                                    <p className="mt-3 flex-1 whitespace-pre-wrap break-words text-sm leading-7 text-slate-400">
                                        {note.content.length > 300
                                            ? `${note.content.slice(0, 300)}...`
                                            : note.content}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                                        <span className="text-[10px] text-slate-600">
                                            Updated {new Date(note.updated_at).toLocaleDateString()}
                                        </span>

                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                onClick={() => openEdit(note)}
                                                aria-label="Edit note"
                                                className="rounded-lg border border-white/10 p-2 text-slate-400 hover:border-violet-300/30 hover:text-violet-300"
                                            >
                                                <Pencil className="size-4" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => deleteNote(note.id)}
                                                aria-label="Delete note"
                                                className="rounded-lg border border-white/10 p-2 text-slate-400 hover:border-rose-400/30 hover:text-rose-400"
                                            >
                                                <Trash2 className="size-4" />
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}

                    {notes.last_page > 1 && (
                        <div className="mt-8 flex flex-wrap justify-center gap-2">
                            {notes.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url ?? '#'}
                                    preserveScroll
                                    className={`rounded-lg px-3 py-2 text-xs ${
                                        link.active
                                            ? 'bg-violet-400 font-bold text-slate-950'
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
