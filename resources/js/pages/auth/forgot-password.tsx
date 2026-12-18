
import { Form, Head } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    KeyRound,
    Mail,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { login } from '@/routes';
import { email } from '@/routes/password';

export default function ForgotPassword({ status }: { status?: string }) {
    return (
        <>
            <Head title="Forgot Password | LANKESTRA" />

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
                            <KeyRound className="size-6 text-orange-300" />
                        </div>
                    </div>

                    <div className="mb-7 text-center">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.06] px-3 py-1.5 text-[9px] font-bold tracking-[0.18em] text-orange-300">
                            <Sparkles className="size-3" />
                            ACCOUNT RECOVERY
                        </div>

                        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                            Forgot password
                            <span className="text-orange-400">?</span>
                        </h1>

                        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-400">
                            No worries! Enter your registered email address
                            and we'll send you a link to reset your password.
                        </p>
                    </div>

                    <div className="rounded-[26px] border border-white/[0.09] bg-[#0a1021]/85 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:p-8">
                        {status && (
                            <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.08] p-4 text-sm leading-6 text-emerald-300">
                                <ShieldCheck className="mt-0.5 size-5 shrink-0" />
                                <span>{status}</span>
                            </div>
                        )}

                        <Form {...email.form()} className="space-y-5">
                            {({ processing, errors }) => (
                                <>
                                    <div className="grid gap-2.5">
                                        <Label
                                            htmlFor="email"
                                            className="text-sm font-semibold text-slate-200"
                                        >
                                            Email address
                                        </Label>

                                        <div className="relative">
                                            <Mail className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-orange-300/60" />

                                            <Input
                                                id="email"
                                                type="email"
                                                name="email"
                                                required
                                                autoComplete="email"
                                                autoFocus
                                                placeholder="you@example.com"
                                                className="h-12 rounded-xl border-white/[0.09] bg-[#11182a] pl-12 text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-2 focus-visible:ring-orange-400/10"
                                            />
                                        </div>

                                        <InputError message={errors.email} />
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="group h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-600 text-sm font-bold text-white shadow-lg shadow-orange-500/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/20"
                                        data-test="email-password-reset-link-button"
                                    >
                                        {processing ? (
                                            'Sending reset link...'
                                        ) : (
                                            <>
                                                Send password reset link
                                                <ArrowRight className="ml-auto size-4 transition group-hover:translate-x-1" />
                                            </>
                                        )}
                                    </Button>
                                </>
                            )}
                        </Form>

                        <div className="mt-6 border-t border-white/[0.07] pt-5 text-center">
                            <TextLink
                                href={login()}
                                className="inline-flex items-center gap-2 text-sm font-semibold text-orange-300 transition hover:text-orange-200"
                            >
                                <ArrowLeft className="size-4" />
                                Back to Login
                            </TextLink>
                        </div>
                    </div>

                    <p className="mt-6 text-center text-[10px] tracking-wide text-slate-400/50">
                        © 2026 LANKESTRA. Explore beyond the stars.
                    </p>
                </div>
            </main>
        </>
    );
}

ForgotPassword.layout = {
    title: 'Forgot password',
    description: 'Enter your email to receive a password reset link',
};
