import { Sidebar, SidebarContent, SidebarHeader } from "../ui/sidebar";
import SidebarUserMenu from "./sidebar-user-menu";

export default function AppSidebar() {
    return(
        <Sidebar>
            <SidebarHeader>
               <SidebarUserMenu/>
            </SidebarHeader>
            <SidebarContent>
            </SidebarContent>
        </Sidebar>
    );
}