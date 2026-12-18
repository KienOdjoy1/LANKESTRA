
import { Form, Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import {
    Camera,
    CheckCircle2,
    ImagePlus,
    Mail,
    Save,
    ShieldCheck,
    Trash2,
    UserRound,
} from 'lucide-react';

import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import DeleteUser from '@/components/delete-user';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/profile';
import type { Auth } from '@/types';
import { send } from '@/routes/verification';

type PageProps = {
    auth: {
        user: Auth['user'] & {
            profile_photo_url?: string | null;
        };
    };
};

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage<PageProps>().props;

    const [photoPreview, setPhotoPreview] = useState<string | null>(null);
    const [removePhoto, setRemovePhoto] = useState(false);

    useEffect(() => {
        return () => {
            if (photoPreview) {
                URL.revokeObjectURL(photoPreview);
            }
        };
    }, [photoPreview]);

    const currentPhoto = removePhoto
        ? null
        : photoPreview || auth.user.profile_photo_url || null;

    const initials = auth.user.name
        .split(' ')
        .map((part) => part.charAt(0))
        .slice(0, 2)
        .join('')
        .toUpperCase();

    return (
        <>
            <Head title="Profile Settings" />

            <div className="mx-auto w-full max-w-5xl space-y-8 pb-12">
                {/* Page heading */}
                <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#111a32] via-[#0b1225] to-[#171027] p-6 shadow-2xl shadow-black/20 sm:p-8">
                    <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-orange-500/10 blur-[90px]" />
                    <div className="pointer-events-none absolute -bottom-24 left-1/3 size-64 rounded-full bg-purple-500/10 blur-[90px]" />

                    <div className="relative flex items-start gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-orange-400/20 bg-orange-500/10 text-orange-300">
                            <UserRound className="size-6" />
                        </div>

                        <div>
                            <p className="mb-2 text-[10px] font-bold tracking-[0.25em] text-orange-300 uppercase">
                                Account Settings
                            </p>

                            <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                                Your Profile
                            </h1>

                            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                                Personalize your LANKESTRA account. Manage
                                your profile picture, personal information,
                                and email address.
                            </p>
                        </div>
                    </div>
                </div>

                <Form
                    {...ProfileController.update.form()}
                    options={{
                        preserveScroll: true,
                    }}
                    className="space-y-7"
                >
                    {({ processing, errors }) => (
                        <>
                            {/* Profile photo */}
                            <section className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0b1225] shadow-xl shadow-black/10">
                                <div className="border-b border-white/[0.07] px-6 py-5 sm:px-8">
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-300">
                                            <Camera className="size-5" />
                                        </div>

                                        <div>
                                            <h2 className="font-bold text-white">
                                                Profile Picture
                                            </h2>
                                            <p className="text-xs text-slate-500">
                                                Choose an image that represents
                                                you.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
                                    <div className="relative mx-auto sm:mx-0">
                                        <div className="flex size-32 items-center justify-center overflow-hidden rounded-full border-4 border-orange-400/30 bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 text-3xl font-black text-white shadow-[0_0_35px_rgba(249,115,22,0.18)]">
                                            {currentPhoto ? (
                                                <img
                                                    src={currentPhoto}
                                                    alt="Profile preview"
                                                    className="size-full object-cover"
                                                />
                                            ) : (
                                                initials || 'U'
                                            )}
                                        </div>

                                        <div className="absolute right-1 bottom-1 flex size-9 items-center justify-center rounded-full border-4 border-[#0b1225] bg-orange-500 text-white">
                                            <Camera className="size-4" />
                                        </div>
                                    </div>

                                    <div className="flex-1 text-center sm:text-left">
                                        <h3 className="text-lg font-bold text-white">
                                            {auth.user.name}
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-400">
                                            {auth.user.email}
                                        </p>

                                        <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
                                            <label
                                                htmlFor="profile_photo"
                                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-pink-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/15 transition hover:-translate-y-0.5 hover:brightness-110"
                                            >
                                                <ImagePlus className="size-4" />
                                                {currentPhoto
                                                    ? 'Change Photo'
                                                    : 'Upload Photo'}
                                            </label>

                                            {currentPhoto && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setPhotoPreview(null);
                                                        setRemovePhoto(true);

                                                        const input =
                                                            document.getElementById(
                                                                'profile_photo',
                                                            ) as HTMLInputElement | null;

                                                        if (input) {
                                                            input.value = '';
                                                        }
                                                    }}
                                                    className="inline-flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
                                                >
                                                    <Trash2 className="size-4" />
                                                    Remove Photo
                                                </button>
                                            )}
                                        </div>

                                        <p className="mt-4 text-xs text-slate-500">
                                            JPG, JPEG, PNG or WEBP. Maximum
                                            file size: 5 MB.
                                        </p>

                                        <InputError
                                            message={errors.profile_photo}
                                            className="mt-2"
                                        />
                                    </div>

                                    <input
                                        id="profile_photo"
                                        name="profile_photo"
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        className="sr-only"
                                        onChange={(event) => {
                                            const file =
                                                event.target.files?.[0];

                                            if (file) {
                                                setPhotoPreview(
                                                    URL.createObjectURL(file),
                                                );
                                                setRemovePhoto(false);
                                            }
                                        }}
                                    />

                                    <input
                                        type="hidden"
                                        name="remove_profile_photo"
                                        value={removePhoto ? '1' : '0'}
                                    />
                                </div>
                            </section>

                            {/* Personal information */}
                            <section className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0b1225] shadow-xl shadow-black/10">
                                <div className="border-b border-white/[0.07] px-6 py-5 sm:px-8">
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-300">
                                            <UserRound className="size-5" />
                                        </div>

                                        <div>
                                            <h2 className="font-bold text-white">
                                                Personal Information
                                            </h2>
                                            <p className="text-xs text-slate-500">
                                                Update your account details.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6 p-6 sm:p-8">
                                    <div className="grid gap-2">
                                        <Label
                                            htmlFor="name"
                                            className="text-sm font-semibold text-slate-300"
                                        >
                                            Full Name
                                        </Label>

                                        <div className="relative">
                                            <UserRound className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-500" />

                                            <Input
                                                id="name"
                                                name="name"
                                                required
                                                autoComplete="name"
                                                defaultValue={auth.user.name}
                                                placeholder="Enter your full name"
                                                className="h-12 rounded-xl border-white/10 bg-[#080e1d] pl-11 text-white placeholder:text-slate-600 focus-visible:border-orange-400/50 focus-visible:ring-orange-400/20"
                                            />
                                        </div>

                                        <InputError message={errors.name} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label
                                            htmlFor="email"
                                            className="text-sm font-semibold text-slate-300"
                                        >
                                            Email Address
                                        </Label>

                                        <div className="relative">
                                            <Mail className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-500" />

                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                required
                                                autoComplete="username"
                                                defaultValue={auth.user.email}
                                                placeholder="Enter your email address"
                                                className="h-12 rounded-xl border-white/10 bg-[#080e1d] pl-11 text-white placeholder:text-slate-600 focus-visible:border-orange-400/50 focus-visible:ring-orange-400/20"
                                            />
                                        </div>

                                        <InputError message={errors.email} />
                                    </div>

                                    {mustVerifyEmail &&
                                        auth.user.email_verified_at === null && (
                                            <div className="rounded-2xl border border-amber-400/20 bg-amber-500/[0.07] p-4">
                                                <div className="flex items-start gap-3">
                                                    <Mail className="mt-0.5 size-5 shrink-0 text-amber-300" />

                                                    <div>
                                                        <p className="text-sm font-semibold text-amber-200">
                                                            Email verification
                                                            required
                                                        </p>

                                                        <p className="mt-1 text-xs leading-5 text-slate-400">
                                                            Your email address
                                                            has not been
                                                            verified yet.
                                                        </p>

                                                        <Link
                                                            href={send()}
                                                            as="button"
                                                            className="mt-3 text-xs font-bold text-orange-300 underline underline-offset-4 transition hover:text-orange-200"
                                                        >
                                                            Resend verification
                                                            email
                                                        </Link>

                                                        {status ===
                                                            'verification-link-sent' && (
                                                            <p className="mt-2 flex items-center gap-2 text-xs font-medium text-emerald-400">
                                                                <CheckCircle2 className="size-4" />
                                                                A new
                                                                verification
                                                                link has been
                                                                sent.
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                    {auth.user.email_verified_at !== null && (
                                        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/15 bg-emerald-500/[0.06] px-4 py-3">
                                            <ShieldCheck className="size-4 text-emerald-400" />
                                            <span className="text-xs font-medium text-emerald-300">
                                                Email address verified
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </section>

                            {/* Save button */}
                            <div className="flex flex-col-reverse items-stretch justify-between gap-4 sm:flex-row sm:items-center">
                                <p className="text-xs text-slate-500">
                                    Make sure your information is correct
                                    before saving.
                                </p>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                    data-test="update-profile-button"
                                    className="h-12 rounded-xl bg-gradient-to-r from-orange-500 to-pink-600 px-7 font-bold text-white shadow-lg shadow-orange-500/15 transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-50"
                                >
                                    <Save className="mr-2 size-4" />
                                    {processing
                                        ? 'Saving Changes...'
                                        : 'Save Changes'}
                                </Button>
                            </div>
                        </>
                    )}
                </Form>

                {/* Account deletion */}
                <div className="overflow-hidden rounded-3xl border border-red-400/15 bg-[#0b1225] shadow-xl shadow-black/10">
                    <div className="border-b border-red-400/10 px-6 py-5 sm:px-8">
                        <div className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-xl bg-red-500/10 text-red-300">
                                <Trash2 className="size-5" />
                            </div>

                            <div>
                                <h2 className="font-bold text-white">
                                    Danger Zone
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Permanently remove your account.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 sm:p-8">
                        <DeleteUser />
                    </div>
                </div>
            </div>
        </>
    );
}

Profile.layout = {
    breadcrumbs: [
        {
            title: 'Profile settings',
            href: edit(),
        },
    ],
};
