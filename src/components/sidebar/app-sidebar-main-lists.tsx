"use client";

import { useToday } from "@/lib/hooks/use-today";
import { useTasks } from "../providers/tasks-provider";
import { SidebarGroup, SidebarGroupContent, SidebarMenu } from "../ui/sidebar";
import SidebarNavigationLink from "./sidebar-navigation-link";
import { MAIN_LISTS } from "@/lib/config/main-lists";
import { mainListTaskCount } from "@/lib/utils/task-filters";
import SidebarSearch from "./sidebar-search";

export default function AppSidebarMainLists() {
    const {tasks} = useTasks();
    const today = useToday();

    return(
        <SidebarGroup>
            <SidebarGroupContent>
                <SidebarMenu>
                    <SidebarSearch/>
                    {MAIN_LISTS.map((list, index) => (
                        <SidebarNavigationLink 
                            item={{
                                href: list.href,
                                label: list.label,
                                badge: mainListTaskCount(tasks, list.slug, today),
                                icon: <list.icon className={list.colorClass}/>
                            }} 
                            key={index}
                        />
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    );
}