
import { Link } from '@inertiajs/react';
import {
    Compass,
    LayoutDashboard,
    Orbit,
    Telescope,
} from 'lucide-react';

import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutDashboard,
    },
    {
        title: 'Solar System',
        href: '/solar-system',
        icon: Orbit,
    },
    {
        title: 'Deep Space',
        href: '/deep-space',
        icon: Telescope,
    },
    {
        title: 'Discoveries',
        href: '/discoveries',
        icon: Compass,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader className="border-b border-sidebar-border/50 px-2 py-3">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            tooltip="LANKESTRA"
                        >
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="px-2 py-4">
                <div className="mb-3 px-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sidebar-foreground/40">
                        Explore Universe
                    </p>
                </div>

                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter className="border-t border-sidebar-border/50 p-3">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
