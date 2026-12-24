"use client";

import { ChevronsUpDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "../ui/sidebar";
import { WorkspaceExtended } from "@/db/schema/workspaces";
import { WorkspaceIcon } from "./workspace-icon";

interface Props {
    workspaces: WorkspaceExtended[];
    active: WorkspaceExtended;
}

export default function SidebarWorkspaceMenu({workspaces, active}: Props) {
    const {isMobile} = useSidebar();

    return(
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton
                            size="lg"
                            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                        >
                            <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                                <WorkspaceIcon isPersonal={active.isPersonal}/>
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <span className="truncate font-medium">
                                    Personal workspace
                                </span>
                                <span className="truncate text-xs">
                                    {active.isPersonal ? "Personal" : active.role === "OWNER" ? "Owner" : "Member"}
                                </span>
                            </div>
                            <ChevronsUpDown className="ml-auto" />
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="min-w-56 rounded-lg"
                        side={isMobile ? "bottom" : "right"}
                        align="start"
                        sideOffset={4}
                    >
                        <DropdownMenuLabel className="text-muted-foreground text-xs">
                            Workspaces
                        </DropdownMenuLabel>
                        {workspaces.map((workspace, index) => (
                            <DropdownMenuItem key={index} className="gap-2 p-2">
                                <div className="flex size-6 items-center justify-center rounded-md border">
                                    <WorkspaceIcon isPersonal={workspace.isPersonal}/>
                                </div>
                                {workspace.name}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}