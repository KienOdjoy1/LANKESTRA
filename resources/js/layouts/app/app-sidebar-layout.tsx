
import { Link, usePage } from '@inertiajs/react';
import {
    Bookmark,
    ChevronDown,
    Compass,
    LayoutDashboard,
    NotebookPen,
    Orbit,
    Telescope,
} from 'lucide-react';

import AppLogoIcon from '@/components/app-logo-icon';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { UserMenuContent } from '@/components/user-menu-content';
import type { AppLayoutProps, User } from '@/types';

const navigation = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Solar System', href: '/solar-system', icon: Orbit },
    { label: 'Deep Space', href: '/deep-space', icon: Telescope },
    { label: 'Discoveries', href: '/discoveries', icon: Compass },
    { label: 'My Favorites', href: '/favorites', icon: Bookmark },
    { label: 'My Notes', href: '/notes', icon: NotebookPen },
];

type ProfileUser = User & {
    profile_photo_url?: string | null;
};

function BrandLogo({ footer = false }: { footer?: boolean }) {
    const content = (
        <>
            <span
                className={`relative flex shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-orange-400 via-orange-500 to-pink-600 shadow-[0_5px_22px_rgba(249,115,22,0.22)] ${
                    footer
                        ? 'size-9'
                        : 'size-11 transition duration-300 group-hover:scale-105 group-hover:rotate-3'
                }`}
            >
                <AppLogoIcon
                    className={footer ? 'size-5 text-white' : 'size-7 text-white'}
                />
            </span>

            <span className="flex flex-col">
                <span
                    className={`font-black tracking-[0.16em] text-white ${
                        footer
                            ? 'text-sm sm:text-base'
                            : 'text-lg transition group-hover:text-orange-200 md:text-xl'
                    }`}
                >
                    LANKESTRA
                </span>

                {!footer && (
                    <span className="mt-1 text-[8px] font-bold tracking-[0.19em] text-orange-300/80 sm:text-[9px]">
                        EXPLORE THE UNIVERSE
                    </span>
                )}
            </span>
        </>
    );

    if (footer) {
        return (
            <div className="inline-flex shrink-0 items-center gap-3 opacity-90">
                {content}
            </div>
        );
    }

    return (
        <Link
            href="/dashboard"
            className="group inline-flex shrink-0 items-center gap-3"
        >
            {content}
        </Link>
    );
}

function ProfileAvatar({
    user,
    size = 'normal',
}: {
    user: ProfileUser;
    size?: 'normal' | 'large';
}) {
    const initials = user.name
        .split(' ')
        .map((part) => part.charAt(0))
        .slice(0, 2)
        .join('')
        .toUpperCase();

    const sizeClass =
        size === 'large' ? 'size-11 rounded-2xl' : 'size-9 rounded-xl';

    return (
        <span
            className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-orange-300/20 bg-gradient-to-br from-orange-400 to-pink-600 font-black text-white shadow-lg shadow-orange-500/15 ${sizeClass}`}
        >
            {user.profile_photo_url ? (
                <img
                    src={user.profile_photo_url}
                    alt={`${user.name}'s profile`}
                    className="size-full object-cover"
                />
            ) : (
                <span className="text-xs">{initials || 'U'}</span>
            )}
        </span>
    );
}

export default function AppSidebarLayout({ children }: AppLayoutProps) {
    const { auth } = usePage().props;
    const currentPath = usePage().url.split('?')[0];

    const user = auth.user as ProfileUser | null;

    const isActive = (href: string) =>
        currentPath === href || currentPath.startsWith(`${href}/`);

    return (
        <AppShell variant="header">
            <div className="min-h-screen bg-[#050816] text-white">
                {/* MAIN NAVIGATION */}
                <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#080D1C]/90 shadow-[0_8px_35px_rgba(0,0,0,0.18)] backdrop-blur-2xl">
                    <div className="mx-auto flex min-h-[82px] w-full max-w-[1700px] items-center justify-between gap-5 px-5 sm:px-8 xl:px-12">
                        <BrandLogo />

                        {/* DESKTOP NAVIGATION */}
                        <nav
                            aria-label="Main navigation"
                            className="hidden items-center gap-1 rounded-2xl border border-white/[0.055] bg-white/[0.025] p-1.5 lg:flex"
                        >
                            {navigation.map((item) => {
                                const Icon = item.icon;
                                const active = isActive(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        aria-current={active ? 'page' : undefined}
                                        className={`group relative flex items-center gap-2 rounded-xl border px-3 py-3 text-[11px] font-semibold transition-all duration-200 xl:px-3.5 xl:text-xs ${
                                            active
                                                ? 'border-orange-400/20 bg-white/[0.055] text-orange-300'
                                                : 'border-transparent text-slate-400 hover:bg-white/[0.045] hover:text-white'
                                        }`}
                                    >
                                        <Icon
                                            className={`size-[17px] shrink-0 transition-colors duration-200 ${
                                                active
                                                    ? 'text-orange-400'
                                                    : 'text-slate-500 group-hover:text-orange-300'
                                            }`}
                                        />
                                        <span className="whitespace-nowrap">
                                            {item.label}
                                        </span>
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* USER PROFILE */}
                        {user && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button
                                        type="button"
                                        aria-label="Open user menu"
                                        className="group flex shrink-0 items-center gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.035] p-2 pr-2.5 transition-all duration-200 hover:border-orange-300/25 hover:bg-white/[0.07] sm:gap-3 sm:pr-3"
                                    >
                                        <ProfileAvatar user={user} />

                                        <span className="hidden min-w-0 text-left sm:block">
                                            <span className="block max-w-[125px] truncate text-xs font-bold text-white">
                                                {user.name}
                                            </span>
                                            <span className="mt-0.5 block text-[10px] font-medium text-slate-500">
                                                Space Explorer
                                            </span>
                                        </span>

                                        <ChevronDown className="hidden size-4 text-slate-500 transition duration-200 group-hover:text-orange-300 sm:block" />
                                    </button>
                                </DropdownMenuTrigger>

                                <DropdownMenuContent
                                    align="end"
                                    sideOffset={12}
                                    className="w-64 rounded-2xl border border-white/10 bg-[#11182B] p-2 text-white shadow-2xl shadow-black/40"
                                >
                                    <div className="mb-2 flex items-center gap-3 rounded-xl border-b border-white/[0.07] px-3 py-3">
                                        <ProfileAvatar
                                            user={user}
                                            size="large"
                                        />
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-bold text-white">
                                                {user.name}
                                            </p>
                                            <p className="text-[10px] text-slate-500">
                                                Space Explorer
                                            </p>
                                        </div>
                                    </div>

                                    <UserMenuContent user={user} />
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                    </div>

                    {/* MOBILE NAVIGATION */}
                    <div className="border-t border-white/[0.055] bg-[#080D1C]/80 px-3 py-2.5 lg:hidden">
                        <nav
                            aria-label="Mobile navigation"
                            className="mx-auto flex max-w-[1700px] items-center gap-2 overflow-x-auto scrollbar-none"
                        >
                            {navigation.map((item) => {
                                const Icon = item.icon;
                                const active = isActive(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        aria-current={active ? 'page' : undefined}
                                        className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 ${
                                            active
                                                ? 'border-orange-400/20 bg-white/[0.055] text-orange-300'
                                                : 'border-transparent text-slate-400 hover:bg-white/[0.045] hover:text-white'
                                        }`}
                                    >
                                        <Icon
                                            className={`size-4 shrink-0 ${
                                                active
                                                    ? 'text-orange-400'
                                                    : 'text-slate-500'
                                            }`}
                                        />
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <AppContent variant="header" className="min-w-0">
                    {children}
                </AppContent>

                {/* FOOTER */}
                <footer className="border-t border-white/[0.06] bg-[#050816] px-5 py-7 sm:px-8 sm:py-8">
                    <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-5 sm:flex-row">
                        <BrandLogo footer />

                        <span className="text-center text-[9px] font-semibold tracking-[0.16em] text-slate-500 sm:text-[10px]">
                            EXPLORE BEYOND THE STARS
                        </span>

                        <button
                            type="button"
                            onClick={() => {
                                window.scrollTo({
                                    top: 0,
                                    behavior: 'smooth',
                                });
                            }}
                            className="text-[10px] font-semibold text-slate-500 transition hover:text-orange-300"
                        >
                            Back to top ↑
                        </button>
                    </div>
                </footer>
            </div>
        </AppShell>
    );
}
