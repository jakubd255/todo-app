import { usePathname } from "next/navigation";
import Link from "next/link";
import { Hash } from "lucide-react";
import ProjectDropdownMenu, { ProjectDropdownMenuProps } from "./project-dropdown-menu";
import { projectTasks } from "@/lib/utils/task-filters";
import { useState } from "react";
import { useTasks } from "@/components/providers/tasks-provider";
import { SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils/cn";

export default function SidebarProjectLink(props: ProjectDropdownMenuProps) {
    const {project} = props;

    const path = `/project/${project.id}`;

    const {setOpenMobile} = useSidebar();
    const pathname = usePathname();
    const {tasks} = useTasks();
    const [menuOpen, setMenuOpen] = useState(false);

    const count = projectTasks(tasks, project.id).length;
    
    return(
        <SidebarMenuItem className="group/project" data-menu-open={menuOpen || undefined}>
            <SidebarMenuButton isActive={pathname.startsWith(path)} asChild>
                <Link href={path} onClick={() => setOpenMobile(false)}>
                    <Hash style={{color: project.color}}/>
                    <span>
                        {project.name}
                    </span>
                </Link>
            </SidebarMenuButton>
            {!!count && (
                <SidebarMenuBadge className={cn(
                    "pointer-events-none transition-opacity group-hover/project:opacity-0",
                    "group-data-[menu-open=true]/project:opacity-0"
                )}>
                    {count}
                </SidebarMenuBadge>
            )}
            <ProjectDropdownMenu
                {...props}
                open={menuOpen}
                onOpenChange={setMenuOpen} 
            />
        </SidebarMenuItem>
    );
}