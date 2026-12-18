
import { usePasskeyRegister } from '@laravel/passkeys/react';
import { useState } from 'react';
import { Fingerprint, KeyRound, Plus, X } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Props = {
    onSuccess: () => void;
};

export default function PasskeyRegistration({ onSuccess }: Props) {
    const [name, setName] = useState(() => {
        const ua = navigator.userAgent;

        const browser = [
            { pattern: /Edg|Edge/, name: 'Edge' },
            { pattern: /OPR|Opera|OPiOS/, name: 'Opera' },
            { pattern: /Firefox|FxiOS/, name: 'Firefox' },
            { pattern: /Chrome|CriOS/, name: 'Chrome' },
            { pattern: /Safari/, name: 'Safari' },
        ].find(({ pattern }) => pattern.test(ua))?.name;

        const os = [
            { pattern: /iPhone/, name: 'iPhone' },
            { pattern: /iPad|Macintosh(?=.*Mobile)/, name: 'iPad' },
            { pattern: /Android/, name: 'Android' },
            { pattern: /Mac/, name: 'Mac' },
            { pattern: /Windows/, name: 'Windows' },
        ].find(({ pattern }) => pattern.test(ua))?.name;

        return [browser, os].filter(Boolean).join(' on ') || '';
    });

    const [showForm, setShowForm] = useState(false);

    const { register, isLoading, error, isSupported } = usePasskeyRegister({
        onSuccess: () => {
            setName('');
            setShowForm(false);
            onSuccess();
        },
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim()) {
            return;
        }

        await register(name);
    };

    const handleCancel = () => {
        setShowForm(false);
        setName('');
    };

    if (!isSupported) {
        return (
            <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm leading-6 text-amber-200">
                Passkeys are not supported in this browser. Try a supported browser or device.
            </div>
        );
    }

    if (!showForm) {
        return (
            <Button
                type="button"
                onClick={() => setShowForm(true)}
                className="h-11 rounded-xl border-0 bg-gradient-to-r from-cyan-500 to-blue-500 px-5 font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-cyan-400 hover:to-blue-400 hover:shadow-cyan-500/30"
            >
                <Plus className="mr-2 h-4 w-4" />
                Add Passkey
            </Button>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-cyan-400/15 bg-[#070d1c] p-5 shadow-inner shadow-cyan-500/5 sm:p-6"
        >
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                    <Fingerprint className="h-5 w-5" />
                </div>
                <div>
                    <h3 className="font-semibold text-white">
                        Register a New Passkey
                    </h3>
                    <p className="text-xs text-slate-400">
                        Give your device a recognizable name.
                    </p>
                </div>
            </div>

            <div className="grid gap-2">
                <Label htmlFor="passkey-name" className="text-sm font-medium text-slate-300">
                    Passkey Name
                </Label>
                <Input
                    id="passkey-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Windows Laptop, iPhone"
                    className="h-11 border-white/10 bg-[#0b1022] text-white placeholder:text-slate-600 focus-visible:border-cyan-400/60 focus-visible:ring-cyan-400/20"
                    autoFocus
                />
                <p className="text-xs text-slate-500">
                    This name helps you identify your registered device later.
                </p>
            </div>

            {error && <InputError message={error} />}

            <div className="flex flex-wrap gap-3">
                <Button
                    type="submit"
                    disabled={isLoading || !name.trim()}
                    className="h-11 rounded-xl border-0 bg-gradient-to-r from-cyan-500 to-blue-500 px-5 font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-cyan-400 hover:to-blue-400 disabled:translate-y-0 disabled:opacity-50"
                >
                    <KeyRound className="mr-2 h-4 w-4" />
                    {isLoading ? 'Registering...' : 'Register Passkey'}
                </Button>

                <Button
                    type="button"
                    variant="ghost"
                    onClick={handleCancel}
                    disabled={isLoading}
                    className="h-11 rounded-xl border border-white/10 px-5 text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                    <X className="mr-2 h-4 w-4" />
                    Cancel
                </Button>
            </div>
        </form>
    );
}
