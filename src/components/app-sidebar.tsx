import { WorkspaceExtended } from "@/db/schema/workspaces";
import SidebarWorkspaceMenu from "./sidebar-workspace-menu";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader } from "./ui/sidebar";
import SidebarUserMenu from "./sidebar-user-menu";

interface Props {
    workspaces: WorkspaceExtended[];
    active: WorkspaceExtended;
}

export default function AppSidebar({workspaces, active}: Props) {
    return(
        <Sidebar>
            <SidebarHeader>
                <SidebarWorkspaceMenu
                    workspaces={workspaces}
                    active={active}
                />
            </SidebarHeader>
            <SidebarContent>
            </SidebarContent>
            <SidebarFooter>
                <SidebarUserMenu/>
            </SidebarFooter>
        </Sidebar>
    );
}