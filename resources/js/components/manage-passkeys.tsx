
import { router } from '@inertiajs/react';
import { Fingerprint, KeyRound, ShieldCheck } from 'lucide-react';
import { destroy } from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyRegistrationController';
import PasskeyItem from '@/components/passkey-item';
import PasskeyRegistration from '@/components/passkey-register';
import type { Passkey } from '@/types/auth';

export type Props = {
    canManagePasskeys?: boolean;
    passkeys?: Passkey[];
};

const EmptyState = () => (
    <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-5 py-9 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
            <Fingerprint className="h-7 w-7" />
        </div>
        <p className="font-semibold text-white">No passkeys yet</p>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
            Add a passkey to sign in securely without entering your password.
        </p>
    </div>
);

export default function ManagePasskeys(props: Props) {
    const passkeys = props.passkeys ?? [];

    const handleDelete = (id: number, onError: () => void) => {
        router.delete(destroy.url(id), {
            preserveScroll: true,
            onError,
        });
    };

    const handleRegisterSuccess = () => {
        router.reload();
    };

    if (!(props.canManagePasskeys ?? false)) {
        return null;
    }

    return (
        <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1022]/90 p-5 shadow-2xl shadow-black/20 sm:p-7">
            <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-cyan-500/10 blur-[80px]" />

            <div className="relative">
                <div className="mb-6 flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                        <KeyRound className="h-6 w-6" />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-white">
                            Passkeys
                        </h2>
                        <p className="mt-1 text-sm text-slate-400">
                            Manage passwordless sign-in for your devices.
                        </p>
                    </div>
                </div>

                <div className="mb-5 flex items-center gap-2 text-xs text-slate-400">
                    <ShieldCheck className="h-4 w-4 text-cyan-300" />
                    Secure authentication for supported devices and browsers.
                </div>

                <div className="space-y-3">
                    {passkeys.length > 0 ? (
                        passkeys.map((passkey) => (
                            <PasskeyItem
                                key={passkey.id}
                                passkey={passkey}
                                onDelete={handleDelete}
                            />
                        ))
                    ) : (
                        <EmptyState />
                    )}
                </div>

                <div className="mt-5">
                    <PasskeyRegistration onSuccess={handleRegisterSuccess} />
                </div>
            </div>
        </section>
    );
}
