
import type { UrlMethodPair } from '@inertiajs/core';
import { router } from '@inertiajs/react';
import { usePasskeyVerify } from '@laravel/passkeys/react';
import { KeyRound, ShieldCheck, Sparkles } from 'lucide-react';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

type Props = {
    routes?: {
        options: UrlMethodPair;
        submit: UrlMethodPair;
    };
    label?: string;
    loadingLabel?: string;
    separator?: string;
};

export default function PasskeyVerify({
    routes,
    label,
    loadingLabel,
    separator,
}: Props = {}) {
    const { verify, isLoading, error, isSupported } = usePasskeyVerify({
        ...(routes && {
            routes: {
                options: routes.options.url,
                submit: routes.submit.url,
            },
        }),
        onSuccess: (response) => {
            router.visit(response.redirect ?? '/dashboard');
        },
    });

    if (!isSupported) {
        return null;
    }

    return (
        <>
            <div className="grid gap-2.5">
                <Button
                    type="button"
                    variant="outline"
                    className="group relative h-12 w-full overflow-hidden rounded-xl border border-orange-400/25 bg-gradient-to-r from-orange-500/[0.12] via-pink-500/[0.10] to-purple-500/[0.12] px-3 text-white shadow-[0_8px_25px_rgba(249,115,22,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300/50 hover:from-orange-500/20 hover:via-pink-500/15 hover:to-purple-500/20 hover:shadow-[0_10px_30px_rgba(249,115,22,0.14)] disabled:translate-y-0 disabled:opacity-60"
                    onClick={verify}
                    disabled={isLoading}
                >
                    <span className="absolute inset-0 bg-gradient-to-r from-orange-400/[0.04] via-transparent to-purple-400/[0.04] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <span className="relative flex w-full items-center justify-center gap-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-orange-300/20 bg-gradient-to-br from-orange-400/20 to-pink-500/20 text-orange-300 shadow-inner shadow-orange-300/10 transition duration-300 group-hover:scale-105">
                            {isLoading ? (
                                <Spinner />
                            ) : (
                                <KeyRound className="size-4" />
                            )}
                        </span>

                        <span className="flex flex-col items-start gap-0">
                            <span className="text-xs font-bold tracking-wide text-white">
                                {isLoading
                                    ? (loadingLabel ?? 'Authenticating...')
                                    : (label ?? 'Sign in with a passkey')}
                            </span>
                            {!isLoading && (
                                <span className="text-[9px] font-medium text-orange-200/60">
                                    Fast, secure and password-free
                                </span>
                            )}
                        </span>

                        {!isLoading && (
                            <ShieldCheck className="ml-auto size-4 shrink-0 text-emerald-300/70 transition duration-300 group-hover:text-emerald-300" />
                        )}
                    </span>
                </Button>

                {error && (
                    <div className="rounded-xl border border-red-400/20 bg-red-400/[0.07] px-3 py-2">
                        <InputError
                            message={error}
                            className="text-center text-xs"
                        />
                    </div>
                )}
            </div>

            <div className="relative my-5 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.13] to-transparent" />
                </div>

                <div className="relative flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-[#0a1021] px-3 py-1 shadow-lg shadow-black/20">
                    <Sparkles className="size-2.5 text-orange-300/70" />
                    <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-slate-400">
                        {separator ?? 'Or continue with email'}
                    </span>
                </div>
            </div>
        </>
    );
}
