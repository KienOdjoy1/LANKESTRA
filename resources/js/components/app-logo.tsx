
import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    return (
        <div className="group inline-flex min-w-0 items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg shadow-orange-500/25 transition duration-300 group-hover:rotate-6 group-hover:scale-105">
                <AppLogoIcon className="size-7 text-white" />
            </span>

            <span className="flex min-w-0 flex-col">
                <span className="truncate text-lg font-black tracking-[0.16em] text-white transition group-hover:text-orange-200 md:text-xl">
                    LANKESTRA
                </span>

                <span className="mt-1 text-[9px] font-bold tracking-[0.19em] text-orange-300/80">
                    EXPLORE THE UNIVERSE
                </span>
            </span>
        </div>
    );
}
