import { usePathname } from "next/navigation";
import { SidebarMenuButton, SidebarMenuItem, useSidebar } from "../ui/sidebar";
import Link from "next/link";
import { Hash } from "lucide-react";
import ProjectDropdownMenu, { ProjectDropdownMenuProps } from "./project-dropdown-menu";

export interface ProjectNavItem {
    name: string;
    id: string;
    color: string;
}

export default function SidebarProjectLink(props: ProjectDropdownMenuProps) {
    const {project} = props;
    const path = `/project/${project.id}`;

    const {setOpenMobile} = useSidebar();
    const pathname = usePathname();
    
    return(
        <SidebarMenuItem>
            <SidebarMenuButton isActive={pathname.startsWith(path)} asChild>
                <Link href={path} onClick={() => setOpenMobile(false)}>
                    <Hash style={{color: project.color}}/>
                    <span>
                        {project.name}
                    </span>
                </Link>
            </SidebarMenuButton>
            <ProjectDropdownMenu {...props}/>
        </SidebarMenuItem>
    );
}