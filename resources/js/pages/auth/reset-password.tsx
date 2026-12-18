
import { Form, Head } from '@inertiajs/react';
import {
    ArrowRight,
    KeyRound,
    LockKeyhole,
    Mail,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';

import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { update } from '@/routes/password';

type Props = {
    token: string;
    email: string;
    passwordRules: string;
};

export default function ResetPassword({ token, email, passwordRules }: Props) {
    return (
        <>
            <Head title="Reset Password | LANKESTRA" />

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
                            ACCOUNT RECOVERY
                        </div>

                        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                            Reset password
                            <span className="text-orange-400">.</span>
                        </h1>

                        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-400">
                            Create a new secure password for your LANKESTRA
                            account and continue exploring the universe.
                        </p>
                    </div>

                    <div className="rounded-[26px] border border-white/[0.09] bg-[#0a1021]/85 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:p-8">
                        <Form
                            {...update.form()}
                            transform={(data) => ({ ...data, token, email })}
                            resetOnSuccess={[
                                'password',
                                'password_confirmation',
                            ]}
                        >
                            {({ processing, errors }) => (
                                <div className="grid gap-5">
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
                                                autoComplete="email"
                                                value={email}
                                                readOnly
                                                className="h-12 rounded-xl border-white/[0.09] bg-[#11182a] pl-12 text-slate-400"
                                            />
                                        </div>

                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="grid gap-2.5">
                                        <Label
                                            htmlFor="password"
                                            className="text-sm font-semibold text-slate-200"
                                        >
                                            New password
                                        </Label>

                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            autoComplete="new-password"
                                            autoFocus
                                            placeholder="Enter new password"
                                            passwordrules={passwordRules}
                                            className="h-12 rounded-xl border-white/[0.09] bg-[#11182a] text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-2 focus-visible:ring-orange-400/10"
                                        />

                                        <InputError message={errors.password} />
                                    </div>

                                    <div className="grid gap-2.5">
                                        <Label
                                            htmlFor="password_confirmation"
                                            className="text-sm font-semibold text-slate-200"
                                        >
                                            Confirm new password
                                        </Label>

                                        <PasswordInput
                                            id="password_confirmation"
                                            name="password_confirmation"
                                            autoComplete="new-password"
                                            placeholder="Confirm new password"
                                            passwordrules={passwordRules}
                                            className="h-12 rounded-xl border-white/[0.09] bg-[#11182a] text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-2 focus-visible:ring-orange-400/10"
                                        />

                                        <InputError
                                            message={errors.password_confirmation}
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="group mt-2 h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-600 text-sm font-bold text-white shadow-lg shadow-orange-500/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/20"
                                        data-test="reset-password-button"
                                    >
                                        {processing ? (
                                            'Resetting password...'
                                        ) : (
                                            <>
                                                Reset password
                                                <ArrowRight className="ml-auto size-4 transition group-hover:translate-x-1" />
                                            </>
                                        )}
                                    </Button>
                                </div>
                            )}
                        </Form>

                        <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/[0.07] pt-5 text-xs text-slate-500">
                            <ShieldCheck className="size-4 text-emerald-300/70" />
                            Your account security matters to us.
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

ResetPassword.layout = {
    title: 'Reset password',
    description: 'Please enter your new password below',
};
