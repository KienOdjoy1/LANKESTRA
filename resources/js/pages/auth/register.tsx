
import { Form, Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    LockKeyhole,
    Mail,
    Orbit,
    Rocket,
    Sparkles,
    Telescope,
    UserRound,
} from 'lucide-react';

import AppLogoIcon from '@/components/app-logo-icon';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';

import { login } from '@/routes';
import { store } from '@/routes/register';

type Props = {
    passwordRules: string;
};

export default function Register({ passwordRules }: Props) {
    return (
        <>
            <Head title="Create Account | LANKESTRA" />

            <main className="relative isolate flex min-h-screen overflow-hidden bg-[#020511] text-white">
                {/* COSMIC BACKGROUND */}
                <div className="pointer-events-none absolute inset-0 -z-30">
    <img
        src="/images/space-background.png"
        alt=""
        className="h-full w-full object-cover opacity-40"
    />
    <div className="absolute inset-0 bg-[#020511]/65" />
    <div className="absolute inset-0 bg-gradient-to-br from-[#020511]/60 via-transparent to-[#020511]/80" />
</div>

                <div className="pointer-events-none absolute -left-40 top-10 -z-20 size-[500px] rounded-full bg-orange-500/[0.08] blur-[150px]" />
                <div className="pointer-events-none absolute -right-40 bottom-0 -z-20 size-[500px] rounded-full bg-purple-600/[0.12] blur-[150px]" />

                <div className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(1px_1px_at_15%_20%,white,transparent),radial-gradient(2px_2px_at_75%_15%,white,transparent),radial-gradient(1px_1px_at_85%_65%,white,transparent),radial-gradient(2px_2px_at_35%_75%,white,transparent),radial-gradient(1px_1px_at_55%_45%,white,transparent)] [background-size:350px_350px]" />

                <div className="mx-auto grid min-h-screen w-full max-w-[1440px] items-center gap-12 px-5 py-10 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-16 xl:px-24">
                    {/* LEFT: BRAND AND INTRODUCTION */}
                    <section className="hidden flex-col justify-center lg:flex">
                        <Link href="/" className="group mb-20 inline-flex w-fit items-center gap-3">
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

                        <div className="max-w-xl">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-400/[0.06] px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-purple-300">
                                <Sparkles className="size-3.5" />
                                BEGIN YOUR COSMIC JOURNEY
                            </div>

                            <h1 className="text-5xl font-black leading-[1.13] tracking-tight xl:text-6xl">
                                Discover
                                <br />
                                something
                                <br />
                                <span className="bg-gradient-to-r from-orange-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                                    extraordinary.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-md text-base leading-8 text-slate-400">
                                Create your account and start exploring planets,
                                distant galaxies, and amazing discoveries across space.
                            </p>

                            {/* FEATURE CARDS */}
                            <div className="mt-12 grid max-w-lg grid-cols-3 gap-3">
                                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur-xl">
                                    <Orbit className="mb-3 size-5 text-orange-300" />
                                    <p className="text-xs font-bold text-white">Solar System</p>
                                    <p className="mt-1 text-[10px] text-slate-500">Explore planets</p>
                                </div>

                                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur-xl">
                                    <Telescope className="mb-3 size-5 text-purple-300" />
                                    <p className="text-xs font-bold text-white">Deep Space</p>
                                    <p className="mt-1 text-[10px] text-slate-500">Discover galaxies</p>
                                </div>

                                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur-xl">
                                    <Sparkles className="mb-3 size-5 text-pink-300" />
                                    <p className="text-xs font-bold text-white">Discoveries</p>
                                    <p className="mt-1 text-[10px] text-slate-500">New discoveries</p>
                                </div>
                            </div>
                        </div>

                        <p className="mt-20 text-xs tracking-wide text-slate-600">
                            © 2026 LANKESTRA. Explore beyond the stars.
                        </p>
                    </section>

                    {/* RIGHT: REGISTER FORM */}
                    <section className="mx-auto w-full max-w-[490px]">
                        {/* MOBILE BRAND */}
                        <div className="mb-8 flex flex-col items-center text-center lg:hidden">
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
                            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-orange-300"
                        >
                            <ArrowLeft className="size-4" />
                            Back to Home
                        </Link>

                        <div className="mb-7">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-400/[0.06] px-3 py-1.5 text-[9px] font-bold tracking-[0.18em] text-purple-300 lg:hidden">
                                <Sparkles className="size-3" />
                                BEGIN YOUR COSMIC JOURNEY
                            </div>

                            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                                Create your account<span className="text-purple-400">.</span>
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                Join LANKESTRA and begin exploring the universe.
                            </p>
                        </div>

                        <div className="rounded-[28px] border border-white/[0.09] bg-[#0a1021]/85 p-6 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8">
                            <Form
                                {...store.form()}
                                resetOnSuccess={['password', 'password_confirmation']}
                                disableWhileProcessing
                                className="flex flex-col gap-6"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="grid gap-4">
                                            <div className="grid gap-2">
                                                <Label
                                                    htmlFor="name"
                                                    className="text-sm font-semibold text-slate-200"
                                                >
                                                    Full name
                                                </Label>

                                                <div className="relative">
                                                    <UserRound className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-orange-300/60" />

                                                    <Input
                                                        id="name"
                                                        type="text"
                                                        required
                                                        autoFocus
                                                        tabIndex={1}
                                                        autoComplete="name"
                                                        name="name"
                                                        placeholder="Enter your full name"
                                                        className="h-12 rounded-xl border-white/[0.09] bg-[#11182a] pl-12 text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-2 focus-visible:ring-orange-400/10"
                                                    />
                                                </div>

                                                <InputError message={errors.name} />
                                            </div>

                                            <div className="grid gap-2">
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
                                                        required
                                                        tabIndex={2}
                                                        autoComplete="email"
                                                        name="email"
                                                        placeholder="you@example.com"
                                                        className="h-12 rounded-xl border-white/[0.09] bg-[#11182a] pl-12 text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-2 focus-visible:ring-orange-400/10"
                                                    />
                                                </div>

                                                <InputError message={errors.email} />
                                            </div>

                                            <div className="grid gap-2">
                                                <Label
                                                    htmlFor="password"
                                                    className="text-sm font-semibold text-slate-200"
                                                >
                                                    Password
                                                </Label>

                                                <div className="relative">
                                                    <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 z-10 size-[18px] -translate-y-1/2 text-orange-300/60" />

                                                    <PasswordInput
                                                        id="password"
                                                        required
                                                        tabIndex={3}
                                                        autoComplete="new-password"
                                                        name="password"
                                                        placeholder="Create a password"
                                                        passwordrules={passwordRules}
                                                        className="h-12 rounded-xl border-white/[0.09] bg-[#11182a] pl-12 text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-2 focus-visible:ring-orange-400/10"
                                                    />
                                                </div>

                                                <InputError message={errors.password} />
                                            </div>

                                            <div className="grid gap-2">
                                                <Label
                                                    htmlFor="password_confirmation"
                                                    className="text-sm font-semibold text-slate-200"
                                                >
                                                    Confirm password
                                                </Label>

                                                <div className="relative">
                                                    <CheckCircle2 className="pointer-events-none absolute left-4 top-1/2 z-10 size-[18px] -translate-y-1/2 text-purple-300/60" />

                                                    <PasswordInput
                                                        id="password_confirmation"
                                                        required
                                                        tabIndex={4}
                                                        autoComplete="new-password"
                                                        name="password_confirmation"
                                                        placeholder="Confirm your password"
                                                        passwordrules={passwordRules}
                                                        className="h-12 rounded-xl border-white/[0.09] bg-[#11182a] pl-12 text-white placeholder:text-slate-600 focus-visible:border-purple-400/60 focus-visible:ring-2 focus-visible:ring-purple-400/10"
                                                    />
                                                </div>

                                                <InputError message={errors.password_confirmation} />
                                            </div>

                                            <Button
                                                type="submit"
                                                className="group mt-2 h-13 w-full rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-600 text-sm font-bold text-white shadow-lg shadow-orange-500/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/20"
                                                tabIndex={5}
                                                disabled={processing}
                                                data-test="register-user-button"
                                            >
                                                {processing ? (
                                                    <>
                                                        <Spinner />
                                                        Creating your account...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Rocket className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                                        Create LANKESTRA Account
                                                        <ArrowRight className="ml-auto size-4 opacity-70 transition group-hover:translate-x-1" />
                                                    </>
                                                )}
                                            </Button>
                                        </div>

                                        <div className="border-t border-white/[0.07] pt-5 text-center text-sm text-slate-400">
                                            Already have an account?{' '}
                                            <TextLink
                                                href={login()}
                                                tabIndex={6}
                                                className="font-bold text-orange-300 transition hover:text-orange-200"
                                            >
                                                Sign in
                                            </TextLink>
                                        </div>
                                    </>
                                )}
                            </Form>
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

Register.layout = {
    title: 'Create an account',
    description: 'Enter your details below to create your account',
};

