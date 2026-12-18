
import { Form, Head } from '@inertiajs/react';
import { useRef } from 'react';
import { KeyRound, LockKeyhole, ShieldCheck, Sparkles } from 'lucide-react';
import SecurityController from '@/actions/App/Http/Controllers/Settings/SecurityController';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/security';
import type { Props as ManagePasskeysProps } from '@/components/manage-passkeys';
import ManagePasskeys from '@/components/manage-passkeys';
import type { Props as ManageTwoFactorProps } from '@/components/manage-two-factor';
import ManageTwoFactor from '@/components/manage-two-factor';

type Props = {
    passwordRules: string;
} & ManagePasskeysProps & ManageTwoFactorProps;

export default function Security(props: Props) {
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    return (
        <>
            <Head title="Security Settings" />

            <div className="relative space-y-8 pb-10">
                <div className="pointer-events-none absolute -top-16 right-0 -z-10 h-64 w-64 rounded-full bg-orange-500/10 blur-[100px]" />

                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-300">
                        <Sparkles className="h-4 w-4" />
                        Account protection
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Security Settings
                    </h1>
                    <p className="max-w-2xl text-sm leading-7 text-slate-400">
                        Protect your LANKESTRA account, manage your password,
                        and configure additional authentication methods.
                    </p>
                </div>

                <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1022]/90 p-5 shadow-2xl shadow-black/20 sm:p-7">
                    <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-orange-500/10 blur-[80px]" />

                    <div className="relative">
                        <div className="mb-6 flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-400/10 text-orange-300">
                                <LockKeyhole className="h-6 w-6" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-white">
                                    Update Password
                                </h2>
                                <p className="mt-1 text-sm text-slate-400">
                                    Use a strong password to keep your account secure.
                                </p>
                            </div>
                        </div>

                        <Form
                            {...SecurityController.update.form()}
                            options={{ preserveScroll: true }}
                            resetOnError={[
                                'password',
                                'password_confirmation',
                                'current_password',
                            ]}
                            resetOnSuccess
                            onError={(errors) => {
                                if (errors.password) {
                                    passwordInput.current?.focus();
                                }

                                if (errors.current_password) {
                                    currentPasswordInput.current?.focus();
                                }
                            }}
                            className="space-y-5"
                        >
                            {({ errors, processing }) => (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="current_password" className="text-sm font-medium text-slate-300">
                                            Current Password
                                        </Label>
                                        <PasswordInput
                                            id="current_password"
                                            ref={currentPasswordInput}
                                            name="current_password"
                                            className="mt-1 block w-full border-white/10 bg-[#070b18] text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-orange-400/20"
                                            autoComplete="current-password"
                                            placeholder="Enter your current password"
                                        />
                                        <InputError message={errors.current_password} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="password" className="text-sm font-medium text-slate-300">
                                            New Password
                                        </Label>
                                        <PasswordInput
                                            id="password"
                                            ref={passwordInput}
                                            name="password"
                                            className="mt-1 block w-full border-white/10 bg-[#070b18] text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-orange-400/20"
                                            autoComplete="new-password"
                                            placeholder="Enter your new password"
                                            passwordrules={props.passwordRules}
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="password_confirmation" className="text-sm font-medium text-slate-300">
                                            Confirm New Password
                                        </Label>
                                        <PasswordInput
                                            id="password_confirmation"
                                            name="password_confirmation"
                                            className="mt-1 block w-full border-white/10 bg-[#070b18] text-white placeholder:text-slate-600 focus-visible:border-orange-400/60 focus-visible:ring-orange-400/20"
                                            autoComplete="new-password"
                                            placeholder="Confirm your new password"
                                            passwordrules={props.passwordRules}
                                        />
                                        <InputError message={errors.password_confirmation} />
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3 pt-2">
                                        <Button
                                            type="submit"
                                            disabled={processing}
                                            data-test="update-password-button"
                                            className="h-11 rounded-xl border-0 bg-gradient-to-r from-orange-500 to-pink-500 px-6 font-semibold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-orange-400 hover:to-pink-400 hover:shadow-orange-500/30 disabled:translate-y-0 disabled:opacity-60"
                                        >
                                            {processing ? 'Saving Changes...' : 'Save Changes'}
                                        </Button>
                                        <span className="text-xs text-slate-500">
                                            Your password will be updated securely.
                                        </span>
                                    </div>
                                </>
                            )}
                        </Form>
                    </div>
                </section>

                <ManageTwoFactor
                    canManageTwoFactor={props.canManageTwoFactor}
                    requiresConfirmation={props.requiresConfirmation}
                    twoFactorEnabled={props.twoFactorEnabled}
                />

                <ManagePasskeys
                    canManagePasskeys={props.canManagePasskeys}
                    passkeys={props.passkeys}
                />
            </div>
        </>
    );
}

Security.layout = {
    breadcrumbs: [
        {
            title: 'Security settings',
            href: edit(),
        },
    ],
};
