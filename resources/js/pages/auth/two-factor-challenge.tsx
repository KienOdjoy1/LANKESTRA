
import { Form, Head } from '@inertiajs/react';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
import { useState } from 'react';
import {
    ArrowRight,
    KeyRound,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from '@/components/ui/input-otp';
import { OTP_MAX_LENGTH } from '@/hooks/use-two-factor-auth';
import { store } from '@/routes/two-factor/login';

export default function TwoFactorChallenge() {
    const [showRecoveryInput, setShowRecoveryInput] = useState<boolean>(false);
    const [code, setCode] = useState<string>('');

    const toggleRecoveryMode = (clearErrors: () => void): void => {
        setShowRecoveryInput((current) => !current);
        clearErrors();
        setCode('');
    };

    return (
        <>
            <Head title="Two-Factor Authentication | LANKESTRA" />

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
                            TWO-FACTOR SECURITY
                        </div>

                        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                            {showRecoveryInput
                                ? 'Recovery code'
                                : 'Authentication code'}
                            <span className="text-orange-400">.</span>
                        </h1>

                        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-400">
                            {showRecoveryInput
                                ? 'Enter one of your emergency recovery codes to securely access your account.'
                                : 'Enter the authentication code provided by your authenticator application.'}
                        </p>
                    </div>

                    <div className="rounded-[26px] border border-white/[0.09] bg-[#0a1021]/85 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:p-8">
                        <div className="mb-6 flex items-center gap-3 rounded-xl border border-orange-300/10 bg-orange-400/[0.05] p-4">
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange-400/10">
                                <ShieldCheck className="size-4 text-orange-300" />
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-white">
                                    Secure verification
                                </p>
                                <p className="mt-1 text-xs leading-5 text-slate-400">
                                    Your account is protected with an
                                    additional security step.
                                </p>
                            </div>
                        </div>

                        <Form
                            {...store.form()}
                            className="space-y-5"
                            resetOnError
                            resetOnSuccess={!showRecoveryInput}
                        >
                            {({ errors, processing, clearErrors }) => (
                                <>
                                    {showRecoveryInput ? (
                                        <div className="grid gap-2.5">
                                            <label
                                                htmlFor="recovery_code"
                                                className="text-sm font-semibold text-slate-200"
                                            >
                                                Recovery code
                                            </label>

                                            <Input
                                                id="recovery_code"
                                                name="recovery_code"
                                                type="text"
                                                placeholder="Enter recovery code"
                                                autoFocus
                                                required
                                                className="h-12 rounded-xl border-white/[0.09] bg-[#11182a] text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-2 focus-visible:ring-orange-400/10"
                                            />

                                            <InputError
                                                message={errors.recovery_code}
                                            />
                                        </div>
                                    ) : (
                                        <div className="grid gap-4">
                                            <div className="text-center">
                                                <p className="text-sm font-semibold text-slate-200">
                                                    Enter your 2FA code
                                                </p>
                                                <p className="mt-1 text-xs text-slate-500">
                                                    Enter the code from your
                                                    authenticator app.
                                                </p>
                                            </div>

                                            <div className="flex justify-center">
                                                <InputOTP
                                                    name="code"
                                                    maxLength={OTP_MAX_LENGTH}
                                                    value={code}
                                                    onChange={setCode}
                                                    disabled={processing}
                                                    pattern={REGEXP_ONLY_DIGITS}
                                                    autoFocus
                                                >
                                                    <InputOTPGroup>
                                                        {Array.from(
                                                            {
                                                                length: OTP_MAX_LENGTH,
                                                            },
                                                            (_, index) => (
                                                                <InputOTPSlot
                                                                    key={index}
                                                                    index={index}
                                                                />
                                                            ),
                                                        )}
                                                    </InputOTPGroup>
                                                </InputOTP>
                                            </div>

                                            <InputError message={errors.code} />
                                        </div>
                                    )}

                                    <Button
                                        type="submit"
                                        className="group h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-600 text-sm font-bold text-white shadow-lg shadow-orange-500/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/20"
                                        disabled={processing}
                                    >
                                        {processing ? (
                                            'Verifying...'
                                        ) : (
                                            <>
                                                Continue
                                                <ArrowRight className="ml-auto size-4 transition group-hover:translate-x-1" />
                                            </>
                                        )}
                                    </Button>

                                    <div className="border-t border-white/[0.07] pt-5 text-center">
                                        <p className="text-xs text-slate-500">
                                            {showRecoveryInput
                                                ? 'Have your authenticator device?'
                                                : 'Unable to access your authenticator?'}
                                        </p>

                                        <button
                                            type="button"
                                            className="mt-2 text-sm font-semibold text-orange-300 underline decoration-orange-300/30 underline-offset-4 transition hover:text-orange-200 hover:decoration-orange-200"
                                            onClick={() =>
                                                toggleRecoveryMode(clearErrors)
                                            }
                                        >
                                            {showRecoveryInput
                                                ? 'Use an authentication code'
                                                : 'Use a recovery code'}
                                        </button>
                                    </div>
                                </>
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
