
import { Form } from '@inertiajs/react';
import { ShieldCheck, ShieldOff, Smartphone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import TwoFactorRecoveryCodes from '@/components/two-factor-recovery-codes';
import TwoFactorSetupModal from '@/components/two-factor-setup-modal';
import { Button } from '@/components/ui/button';
import { useTwoFactorAuth } from '@/hooks/use-two-factor-auth';
import { disable, enable } from '@/routes/two-factor';

export type Props = {
    canManageTwoFactor?: boolean;
    requiresConfirmation?: boolean;
    twoFactorEnabled?: boolean;
};

export default function ManageTwoFactor(props: Props) {
    const requiresConfirmation = props.requiresConfirmation ?? false;
    const twoFactorEnabled = props.twoFactorEnabled ?? false;

    const {
        qrCodeSvg,
        hasSetupData,
        manualSetupKey,
        clearSetupData,
        clearTwoFactorAuthData,
        fetchSetupData,
        recoveryCodesList,
        fetchRecoveryCodes,
        errors,
    } = useTwoFactorAuth();

    const [showSetupModal, setShowSetupModal] = useState(false);
    const prevTwoFactorEnabled = useRef(twoFactorEnabled);

    useEffect(() => {
        if (prevTwoFactorEnabled.current && !twoFactorEnabled) {
            clearTwoFactorAuthData();
        }

        prevTwoFactorEnabled.current = twoFactorEnabled;
    }, [twoFactorEnabled, clearTwoFactorAuthData]);

    if (!(props.canManageTwoFactor ?? false)) {
        return null;
    }

    return (
        <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1022]/90 p-5 shadow-2xl shadow-black/20 sm:p-7">
            <div className="pointer-events-none absolute -top-20 -right-16 size-48 rounded-full bg-violet-500/10 blur-[80px]" />

            <div className="relative">
                <div className="mb-6 flex items-center gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300">
                        <ShieldCheck className="size-6" />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-white">
                            Two-Factor Authentication
                        </h2>
                        <p className="mt-1 text-sm text-slate-400">
                            Add another layer of protection to your account.
                        </p>
                    </div>
                </div>

                {twoFactorEnabled ? (
                    <div className="space-y-5">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                                <span className="size-1.5 rounded-full bg-emerald-400" />
                                Two-factor authentication enabled
                            </span>
                        </div>

                        <p className="max-w-2xl text-sm leading-7 text-slate-400">
                            Your account is protected with an additional
                            verification code. You can retrieve this code
                            from your authenticator application.
                        </p>

                        <Form {...disable.form()} options={{ preserveScroll: true }}>
                            {({ processing }) => (
                                <Button
                                    variant="destructive"
                                    type="submit"
                                    disabled={processing}
                                    className="h-11 rounded-xl border border-red-400/20 bg-red-500/10 px-5 font-semibold text-red-300 shadow-none transition-all duration-300 hover:bg-red-500/20 hover:text-red-200 disabled:opacity-60"
                                >
                                    <ShieldOff className="mr-2 size-4" />
                                    {processing ? 'Disabling...' : 'Disable 2FA'}
                                </Button>
                            )}
                        </Form>

                        <div className="border-t border-white/10 pt-5">
                            <TwoFactorRecoveryCodes
                                recoveryCodesList={recoveryCodesList}
                                fetchRecoveryCodes={fetchRecoveryCodes}
                                errors={errors}
                            />
                        </div>
                    </div>
                ) : (
                    <div className="space-y-5">
                        <div className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-4">
                            <Smartphone className="mt-0.5 size-5 shrink-0 text-violet-300" />
                            <p className="text-sm leading-7 text-slate-400">
                                Enable two-factor authentication to require
                                a secure verification code when signing in.
                                You will need an authenticator app on your phone.
                            </p>
                        </div>

                        {hasSetupData ? (
                            <Button
                                onClick={() => setShowSetupModal(true)}
                                className="h-11 rounded-xl border-0 bg-gradient-to-r from-violet-500 to-indigo-500 px-5 font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-violet-400 hover:to-indigo-400 hover:shadow-violet-500/30"
                            >
                                <ShieldCheck className="mr-2 size-4" />
                                Continue Setup
                            </Button>
                        ) : (
                            <Form
                                {...enable.form()}
                                options={{ preserveScroll: true }}
                                onSuccess={() => setShowSetupModal(true)}
                            >
                                {({ processing }) => (
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="h-11 rounded-xl border-0 bg-gradient-to-r from-violet-500 to-indigo-500 px-5 font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-violet-400 hover:to-indigo-400 disabled:translate-y-0 disabled:opacity-60"
                                    >
                                        <ShieldCheck className="mr-2 size-4" />
                                        {processing ? 'Enabling...' : 'Enable 2FA'}
                                    </Button>
                                )}
                            </Form>
                        )}
                    </div>
                )}
            </div>

            <TwoFactorSetupModal
                isOpen={showSetupModal}
                onClose={() => setShowSetupModal(false)}
                requiresConfirmation={requiresConfirmation}
                twoFactorEnabled={twoFactorEnabled}
                qrCodeSvg={qrCodeSvg}
                manualSetupKey={manualSetupKey}
                clearSetupData={clearSetupData}
                fetchSetupData={fetchSetupData}
                errors={errors}
            />
        </section>
    );
}
