import { usePathname } from "next/navigation";
import { SidebarMenuButton, SidebarMenuItem, useSidebar } from "../ui/sidebar";
import Link from "next/link";
import { Hash } from "lucide-react";
import { Project } from "@/db/schema/projects";
import ProjectDropdownMenu from "./project-dropdown-menu";

export interface ProjectNavItem {
    name: string;
    id: string;
    color: string;
}

export default function SidebarProjectLink({project}: {project: Project}) {
    const {setOpenMobile} = useSidebar();
    const pathname = usePathname();
    
    return(
        <SidebarMenuItem>
            <SidebarMenuButton
                isActive={pathname.startsWith(`/projects/${project.id}`)}
                asChild
            >
                <Link href={`/projects/${project.id}`} onClick={() => setOpenMobile(false)}>
                    <Hash style={{color: project.color}}/>
                    <span>
                        {project.name}
                    </span>
                </Link>
            </SidebarMenuButton>
            <ProjectDropdownMenu project={project}/>
        </SidebarMenuItem>
    );
}