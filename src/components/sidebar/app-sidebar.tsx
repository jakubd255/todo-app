import { Sidebar, SidebarContent, SidebarHeader } from "../ui/sidebar";
import AppSidebarMainLists from "./app-sidebar-main-lists";
import AppSidebarProjects from "./app-sidebar-projects";
import SidebarUserMenu from "./sidebar-user-menu";

export default function AppSidebar() {
    return(
        <Sidebar>
            <SidebarHeader>
               <SidebarUserMenu/>
            </SidebarHeader>
            <SidebarContent>
                <AppSidebarMainLists/>
                <AppSidebarProjects/>
            </SidebarContent>
        </Sidebar>
    );
}