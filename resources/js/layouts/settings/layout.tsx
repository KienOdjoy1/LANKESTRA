
import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import {
    LockKeyhole,
    UserRound,
    Settings2,
    ChevronRight,
} from 'lucide-react';

import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn, toUrl } from '@/lib/utils';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';
import type { NavItem } from '@/types';

const sidebarNavItems: NavItem[] = [
    {
        title: 'Profile',
        href: edit(),
        icon: UserRound,
    },
    {
        title: 'Security',
        href: editSecurity(),
        icon: LockKeyhole,
    },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { isCurrentOrParentUrl } = useCurrentUrl();

    return (
        <div className="relative min-h-full overflow-hidden bg-[#050816] px-4 py-8 text-white sm:px-6 lg:px-8">
            <div className="pointer-events-none absolute -top-32 right-0 size-96 rounded-full bg-orange-500/[0.06] blur-[120px]" />
            <div className="pointer-events-none absolute bottom-0 left-0 size-96 rounded-full bg-purple-600/[0.06] blur-[120px]" />

            <div className="relative mx-auto max-w-7xl">
                <div className="mb-8 flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-2xl border border-orange-400/20 bg-orange-500/10 text-orange-300">
                        <Settings2 className="size-6" />
                    </div>

                    <div>
                        <p className="text-[10px] font-bold tracking-[0.25em] text-orange-300 uppercase">
                            LANKESTRA Account
                        </p>
                        <h1 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">
                            Settings
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">
                            Manage your profile, security, and account
                            preferences.
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8">
                    <aside className="h-fit rounded-3xl border border-white/[0.08] bg-[#0b1225] p-4 shadow-xl shadow-black/10">
                        <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase">
                            Account Menu
                        </p>

                        <nav
                            className="flex flex-col gap-2"
                            aria-label="Settings"
                        >
                            {sidebarNavItems.map((item, index) => {
                                const active = isCurrentOrParentUrl(
                                    item.href,
                                );

                                const Icon = item.icon ?? UserRound;

                                return (
                                    <Link
                                        key={`${toUrl(item.href)}-${index}`}
                                        href={item.href}
                                        className={cn(
                                            'group flex min-h-12 items-center justify-between rounded-xl border px-4 py-3 transition duration-200',
                                            active
                                                ? 'border-orange-400/20 bg-gradient-to-r from-orange-500/15 to-pink-500/[0.07] text-orange-200 shadow-lg shadow-orange-950/10'
                                                : 'border-transparent text-slate-400 hover:border-white/[0.06] hover:bg-white/[0.04] hover:text-white',
                                        )}
                                    >
                                        <span className="flex items-center gap-3">
                                            <Icon
                                                className={cn(
                                                    'size-4 transition',
                                                    active
                                                        ? 'text-orange-300'
                                                        : 'text-slate-500 group-hover:text-orange-300',
                                                )}
                                            />
                                            <span className="text-sm font-semibold">
                                                {item.title}
                                            </span>
                                        </span>

                                        <ChevronRight
                                            className={cn(
                                                'size-4 transition',
                                                active
                                                    ? 'text-orange-300'
                                                    : 'text-slate-600 group-hover:translate-x-0.5 group-hover:text-slate-300',
                                            )}
                                        />
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="mt-5 rounded-2xl border border-purple-400/10 bg-purple-500/[0.06] p-4">
                            <p className="text-xs font-bold text-purple-200">
                                Your universe. Your account.
                            </p>
                            <p className="mt-1 text-[11px] leading-5 text-slate-500">
                                Keep your personal information and security
                                settings up to date.
                            </p>
                        </div>
                    </aside>

                    <main className="min-w-0">{children}</main>
                </div>
            </div>
        </div>
    );
}
