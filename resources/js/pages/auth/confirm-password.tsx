
import { Form, Head } from '@inertiajs/react';
import {
    ArrowRight,
    LockKeyhole,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';

import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';

import { store } from '@/routes/password/confirm';

import {
    index as confirmOptions,
    store as confirmStore,
} from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyConfirmationController';

import PasskeyVerify from '@/components/passkey-verify';

export default function ConfirmPassword() {
    return (
        <>
            <Head title="Confirm Password | LANKESTRA" />

            <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#020511] px-4 py-12">
                <div className="pointer-events-none absolute inset-0 -z-30">
                    <img
                        src="/images/space-background.png"
                        alt=""
                        className="h-full w-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-[#020511]/65" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#020511]/60 via-transparent to-[#020511]/80" />
                </div>

                <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/[0.06] blur-[120px]" />

                <div className="mx-auto w-full max-w-[460px]">
                    <div className="mb-6 flex items-center justify-center">
                        <div className="flex size-14 items-center justify-center rounded-2xl border border-orange-300/20 bg-gradient-to-br from-orange-400/20 to-pink-500/10 shadow-lg shadow-orange-500/10">
                            <LockKeyhole className="size-6 text-orange-300" />
                        </div>
                    </div>

                    <div className="mb-7 text-center">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.06] px-3 py-1.5 text-[9px] font-bold tracking-[0.18em] text-orange-300">
                            <Sparkles className="size-3" />
                            SECURITY CHECK
                        </div>

                        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                            Confirm identity
                            <span className="text-orange-400">.</span>
                        </h1>

                        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-400">
                            This is a secure area. Confirm your identity before
                            continuing to your LANKESTRA account.
                        </p>
                    </div>

                    <div className="rounded-[26px] border border-white/[0.09] bg-[#0a1021]/85 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:p-8">
                        <div className="mb-5 flex items-center gap-3 rounded-xl border border-orange-300/10 bg-orange-400/[0.05] p-4">
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange-400/10">
                                <ShieldCheck className="size-4 text-orange-300" />
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-white">
                                    Protected session
                                </p>
                                <p className="mt-1 text-xs leading-5 text-slate-400">
                                    Choose a passkey or confirm with your
                                    password.
                                </p>
                            </div>
                        </div>

                        <PasskeyVerify
                            routes={{
                                options: confirmOptions(),
                                submit: confirmStore(),
                            }}
                            label="Confirm with passkey"
                            loadingLabel="Confirming..."
                            separator="Or confirm with password"
                        />

                        <Form
                            {...store.form()}
                            resetOnSuccess={['password']}
                        >
                            {({ processing, errors }) => (
                                <div className="space-y-5">
                                    <div className="grid gap-2.5">
                                        <label
                                            htmlFor="password"
                                            className="text-sm font-semibold text-slate-200"
                                        >
                                            Current password
                                        </label>

                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            placeholder="Enter your password"
                                            autoComplete="current-password"
                                            autoFocus
                                            className="h-12 rounded-xl border-white/[0.09] bg-[#11182a] text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-2 focus-visible:ring-orange-400/10"
                                        />

                                        <InputError
                                            message={errors.password}
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        className="group h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-600 text-sm font-bold text-white shadow-lg shadow-orange-500/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/20"
                                        disabled={processing}
                                    >
                                        {processing ? (
                                            'Confirming password...'
                                        ) : (
                                            <>
                                                Confirm password
                                                <ArrowRight className="ml-auto size-4 transition group-hover:translate-x-1" />
                                            </>
                                        )}
                                    </Button>
                                </div>
                            )}
                        </Form>
                    </div>

                    <p className="mt-6 text-center text-[10px] tracking-wide text-slate-400/50">
                        © 2026 LANKESTRA. Explore beyond the stars.
                    </p>
                </div>
            </main>
        </>
    );
}

ConfirmPassword.layout = {
    title: 'Confirm password',
    description:
        'This is a secure area of the application. Please confirm your password before continuing.',
};
