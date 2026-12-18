
import { Form, Head } from '@inertiajs/react';
import {
    ArrowLeft,
    CheckCircle2,
    Mail,
    RefreshCw,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';

import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { logout } from '@/routes';
import { send } from '@/routes/verification';

export default function VerifyEmail({ status }: { status?: string }) {
    const verificationSent = status === 'verification-link-sent';

    return (
        <>
            <Head title="Verify Email | LANKESTRA" />

            <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#020511] px-4 py-12">
                {/* Space background */}
                <div className="pointer-events-none absolute inset-0 -z-30">
                    <img
                        src="/images/space-background.png"
                        alt=""
                        className="h-full w-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-[#020511]/65" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#020511]/60 via-transparent to-[#020511]/80" />
                </div>

                {/* Ambient glow */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/[0.06] blur-[120px]" />

                <div className="mx-auto w-full max-w-[460px]">
                    <div className="mb-6 flex items-center justify-center">
                        <div className="relative flex size-16 items-center justify-center rounded-2xl border border-orange-300/20 bg-gradient-to-br from-orange-400/20 to-pink-500/10 shadow-lg shadow-orange-500/10">
                            <Mail className="size-7 text-orange-300" />

                            <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full border border-emerald-300/20 bg-emerald-400/15">
                                <ShieldCheck className="size-3.5 text-emerald-300" />
                            </span>
                        </div>
                    </div>

                    <div className="mb-7 text-center">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.06] px-3 py-1.5 text-[9px] font-bold tracking-[0.18em] text-orange-300">
                            <Sparkles className="size-3" />
                            ACCOUNT SECURITY
                        </div>

                        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                            Verify your email
                            <span className="text-orange-400">.</span>
                        </h1>

                        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-400">
                            You're almost ready to explore the universe!
                            Please verify your email address by clicking the
                            link we sent to your inbox.
                        </p>
                    </div>

                    <div className="rounded-[26px] border border-white/[0.09] bg-[#0a1021]/85 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:p-8">
                        {verificationSent && (
                            <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.08] p-4 text-sm leading-6 text-emerald-300">
                                <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
                                <span>
                                    A new verification link has been sent to
                                    the email address you provided during
                                    registration.
                                </span>
                            </div>
                        )}

                        <div className="mb-6 rounded-xl border border-orange-300/10 bg-orange-400/[0.05] p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange-400/10">
                                    <Mail className="size-4 text-orange-300" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-white">
                                        Check your inbox
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-slate-400">
                                        Don't forget to check your spam or
                                        junk folder.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <Form {...send.form()} className="space-y-5">
                            {({ processing }) => (
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="group h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-600 text-sm font-bold text-white shadow-lg shadow-orange-500/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/20"
                                >
                                    {processing ? (
                                        <>
                                            <RefreshCw className="size-4 animate-spin" />
                                            Sending verification email...
                                        </>
                                    ) : (
                                        <>
                                            <RefreshCw className="size-4 transition group-hover:rotate-45" />
                                            Resend verification email
                                        </>
                                    )}
                                </Button>
                            )}
                        </Form>

                        <div className="mt-6 border-t border-white/[0.07] pt-5 text-center">
                            <TextLink
                                href={logout()}
                                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-orange-300"
                            >
                                <ArrowLeft className="size-4" />
                                Log out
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

VerifyEmail.layout = {
    title: 'Email verification',
    description:
        'Please verify your email address by clicking on the link we just emailed to you.',
};
