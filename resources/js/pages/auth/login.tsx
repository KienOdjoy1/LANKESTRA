
import { Form, Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    LockKeyhole,
    Mail,
    Orbit,
    Rocket,
    Sparkles,
    Telescope,
} from 'lucide-react';

import AppLogoIcon from '@/components/app-logo-icon';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import PasskeyVerify from '@/components/passkey-verify';

import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Log in | LANKESTRA" />

            <main className="relative isolate flex min-h-screen overflow-hidden bg-[#020511] text-white">
                {/* COSMIC BACKGROUND IMAGE */}
                <div className="pointer-events-none absolute inset-0 -z-30">
                    <img
                        src="/images/space-background.png"
                        alt=""
                        className="h-full w-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-[#020511]/65" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#020511]/60 via-transparent to-[#020511]/80" />
                </div>

                {/* AMBIENT GLOW */}
                <div className="pointer-events-none absolute -left-40 top-10 -z-20 size-[500px] rounded-full bg-orange-500/[0.08] blur-[150px]" />
                <div className="pointer-events-none absolute -right-40 bottom-0 -z-20 size-[500px] rounded-full bg-purple-600/[0.12] blur-[150px]" />

                {/* STAR FIELD */}
                <div className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(1px_1px_at_15%_20%,white,transparent),radial-gradient(2px_2px_at_75%_15%,white,transparent),radial-gradient(1px_1px_at_85%_65%,white,transparent),radial-gradient(2px_2px_at_35%_75%,white,transparent),radial-gradient(1px_1px_at_55%_45%,white,transparent)] [background-size:350px_350px]" />

                <div className="mx-auto grid min-h-screen w-full max-w-[1440px] items-center gap-12 px-5 py-10 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-16 xl:px-24">
                    {/* LEFT: BRAND AND INTRODUCTION */}
                    <section className="hidden flex-col justify-center lg:flex">
                        <Link
                            href="/"
                            className="group mb-20 inline-flex w-fit items-center gap-3"
                        >
                            <span className="flex size-12 items-center justify-center rounded-2xl border border-orange-300/20 bg-gradient-to-br from-orange-400/20 to-pink-500/10 shadow-lg shadow-orange-500/10 transition duration-300 group-hover:rotate-6 group-hover:scale-105">
                                <AppLogoIcon className="size-7 text-orange-300" />
                            </span>

                            <span className="flex flex-col">
                                <span className="text-xl font-black tracking-[0.16em] text-white">
                                    LANKESTRA
                                </span>
                                <span className="mt-1 text-[9px] font-bold tracking-[0.2em] text-orange-300/70">
                                    EXPLORE THE UNIVERSE
                                </span>
                            </span>
                        </Link>

                        <div className="relative max-w-xl">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.06] px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-orange-300">
                                <Sparkles className="size-3.5" />
                                YOUR COSMIC JOURNEY BEGINS
                            </div>

                            <h1 className="text-5xl font-black leading-[1.13] tracking-tight xl:text-6xl">
                                The universe
                                <br />
                                is waiting
                                <br />
                                <span className="bg-gradient-to-r from-orange-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                                    to be explored.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-md text-base leading-8 text-slate-400">
                                Discover distant galaxies, explore our solar system,
                                and uncover the latest discoveries beyond our world.
                            </p>

                            {/* FEATURE CARDS */}
                            <div className="mt-12 grid max-w-lg grid-cols-3 gap-3">
                                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur-xl">
                                    <Orbit className="mb-3 size-5 text-orange-300" />
                                    <p className="text-xs font-bold text-white">
                                        Solar System
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-500">
                                        Explore planets
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur-xl">
                                    <Telescope className="mb-3 size-5 text-purple-300" />
                                    <p className="text-xs font-bold text-white">
                                        Deep Space
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-500">
                                        Beyond our world
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur-xl">
                                    <Sparkles className="mb-3 size-5 text-pink-300" />
                                    <p className="text-xs font-bold text-white">
                                        Discoveries
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-500">
                                        Explore the latest
                                    </p>
                                </div>
                            </div>
                        </div>

                        <p className="mt-20 text-xs tracking-wide text-slate-600">
                            © 2026 LANKESTRA. Explore beyond the stars.
                        </p>
                    </section>

                    {/* RIGHT: LOGIN FORM */}
                    <section className="mx-auto w-full max-w-[470px]">
                        {/* MOBILE BRAND */}
                        <div className="mb-9 flex flex-col items-center text-center lg:hidden">
                            <Link href="/" className="group flex items-center gap-3">
                                <span className="flex size-12 items-center justify-center rounded-2xl border border-orange-300/20 bg-gradient-to-br from-orange-400/20 to-pink-500/10 shadow-lg shadow-orange-500/10">
                                    <AppLogoIcon className="size-7 text-orange-300" />
                                </span>

                                <span className="flex flex-col text-left">
                                    <span className="text-xl font-black tracking-[0.16em]">
                                        LANKESTRA
                                    </span>
                                    <span className="mt-1 text-[9px] font-bold tracking-[0.2em] text-orange-300/70">
                                        EXPLORE THE UNIVERSE
                                    </span>
                                </span>
                            </Link>
                        </div>

                        <Link
                            href="/"
                            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-orange-300"
                        >
                            <ArrowLeft className="size-4" />
                            Back to Home
                        </Link>

                        <div className="mb-8">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.06] px-3 py-1.5 text-[9px] font-bold tracking-[0.18em] text-orange-300 lg:hidden">
                                <Sparkles className="size-3" />
                                YOUR COSMIC JOURNEY BEGINS
                            </div>

                            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                                Welcome back<span className="text-orange-400">.</span>
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                Sign in to continue your journey through the universe.
                            </p>
                        </div>

                        <div className="rounded-[28px] border border-white/[0.09] bg-[#0a1021]/85 p-6 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-9">
                            <PasskeyVerify />

                            <Form
                                {...store.form()}
                                resetOnSuccess={['password']}
                                className="flex flex-col gap-6"
                            >
                                {({ processing, errors }) => (
                                    <>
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
                                                        required
                                                        autoFocus
                                                        tabIndex={1}
                                                        autoComplete="email"
                                                        placeholder="you@example.com"
                                                        className="h-13 rounded-xl border-white/[0.09] bg-[#11182a] pl-12 text-white shadow-inner shadow-black/10 placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-2 focus-visible:ring-orange-400/10"
                                                    />
                                                </div>

                                                <InputError message={errors.email} />
                                            </div>

                                            <div className="grid gap-2.5">
                                                <div className="flex items-center justify-between gap-3">
                                                    <Label
                                                        htmlFor="password"
                                                        className="text-sm font-semibold text-slate-200"
                                                    >
                                                        Password
                                                    </Label>

                                                    {canResetPassword && (
                                                        <TextLink
                                                            href={request()}
                                                            className="text-xs font-semibold text-orange-300 transition hover:text-orange-200"
                                                            tabIndex={5}
                                                        >
                                                            Forgot password?
                                                        </TextLink>
                                                    )}
                                                </div>

                                                <div className="relative">
                                                    <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 z-10 size-[18px] -translate-y-1/2 text-orange-300/60" />

                                                    <PasswordInput
                                                        id="password"
                                                        name="password"
                                                        required
                                                        tabIndex={2}
                                                        autoComplete="current-password"
                                                        placeholder="Enter your password"
                                                        className="h-13 rounded-xl border-white/[0.09] bg-[#11182a] pl-12 text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-2 focus-visible:ring-orange-400/10"
                                                    />
                                                </div>

                                                <InputError message={errors.password} />
                                            </div>

                                            <div className="flex items-center gap-3 pt-1">
                                                <Checkbox
                                                    id="remember"
                                                    name="remember"
                                                    tabIndex={3}
                                                    className="border-white/25 data-[state=checked]:border-orange-500 data-[state=checked]:bg-orange-500"
                                                />

                                                <Label
                                                    htmlFor="remember"
                                                    className="cursor-pointer text-sm text-slate-400"
                                                >
                                                    Remember me
                                                </Label>
                                            </div>

                                            <Button
                                                type="submit"
                                                className="group mt-2 h-13 w-full rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-600 text-sm font-bold text-white shadow-lg shadow-orange-500/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/20"
                                                tabIndex={4}
                                                disabled={processing}
                                                data-test="login-button"
                                            >
                                                {processing ? (
                                                    <>
                                                        <Spinner />
                                                        Signing you in...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Rocket className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                                        Sign in to LANKESTRA
                                                        <ArrowRight className="ml-auto size-4 opacity-70 transition group-hover:translate-x-1" />
                                                    </>
                                                )}
                                            </Button>
                                        </div>

                                        <div className="border-t border-white/[0.07] pt-5 text-center text-sm text-slate-400">
                                            Don't have an account?{' '}
                                            <TextLink
                                                href={register()}
                                                tabIndex={6}
                                                className="font-bold text-orange-300 transition hover:text-orange-200"
                                            >
                                                Create one
                                            </TextLink>
                                        </div>
                                    </>
                                )}
                            </Form>

                            {status && (
                                <div className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.08] p-3 text-center text-sm font-medium text-emerald-300">
                                    {status}
                                </div>
                            )}
                        </div>

                        <p className="mt-7 text-center text-[10px] tracking-wide text-slate-600 lg:hidden">
                            © 2026 LANKESTRA. Explore beyond the stars.
                        </p>
                    </section>
                </div>
            </main>
        </>
    );
}

Login.layout = {
    title: 'Log in to your account',
    description: 'Enter your email and password below to log in',
};
