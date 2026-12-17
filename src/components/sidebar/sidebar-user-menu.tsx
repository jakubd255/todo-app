"use client";

import { ChevronsUpDown, LogOut, Settings, ShieldAlert } from "lucide-react";
import UserAvatar from "../kit/user-avatar";
import { useSession } from "../providers/session-provider";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "../ui/sidebar";
import Link from "next/link";
import logOutAction from "@/actions/auth/log-out";
import { hasPermission } from "@/lib/auth/permissions";
import ThemeSubMenu from "./theme-submenu";

export default function SidebarUserMenu() {
    const {isMobile} = useSidebar();
    const {user} = useSession();

    return(
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton size="lg">
                            <UserAvatar user={user}/>
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <span className="truncate font-medium">
                                    {user.name}
                                </span>
                                <span className="truncate text-xs">
                                    {user.email}
                                </span>
                            </div>
                            <ChevronsUpDown className="ml-auto size-4"/>
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="min-w-56 rounded-lg"
                        side={isMobile ? "bottom" : "right"}
                        align="start"
                        sideOffset={4}
                    >
                        <DropdownMenuLabel className="text-muted-foreground text-xs">
                            {user.email}
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator/>
                        <DropdownMenuItem asChild>
                            <Link href="/settings/profile">
                                <Settings/> Settings
                            </Link>
                        </DropdownMenuItem>
                        {hasPermission(user, "admin:access") && (
                            <DropdownMenuItem asChild>
                                <Link href="/admin">
                                    <ShieldAlert/>
                                    Admin dashboard
                                </Link>
                            </DropdownMenuItem>
                        )}
                        <ThemeSubMenu/>
                        <DropdownMenuSeparator/>
                        <DropdownMenuItem onClick={logOutAction}>
                            <LogOut/>
                            Log out
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}