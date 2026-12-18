"use client";

import Link from "next/link";
import { SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, useSidebar } from "../ui/sidebar";
import { usePathname } from "next/navigation";

export interface SectionNavItem {
    label: string;
    href: string;
    icon: React.ReactNode;
    exact?: boolean;
    badge?: number;
}

export default function SidebarNavigationLink({item}: {item: SectionNavItem}) {
    const {setOpenMobile} = useSidebar();
    const pathname = usePathname();
    
    return(
        <SidebarMenuItem>
            <SidebarMenuButton
                isActive={item.exact ? pathname === item.href : pathname.startsWith(item.href)}
                asChild
            >
                <Link href={item.href} onClick={() => setOpenMobile(false)}>
                    {item.icon}
                    <span>
                        {item.label}
                    </span>
                </Link>
            </SidebarMenuButton>
            {!!item.badge && (
                <SidebarMenuBadge>
                    {item.badge}
                </SidebarMenuBadge>
            )}
        </SidebarMenuItem>
    );
}