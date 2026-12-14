import BackToApp from "./back-to-app";
import SidebarNavigationLink, { SectionNavItem } from "./sidebar-navigation-link";
import SidebarUserMenu from "./sidebar-user-menu";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu } from "../ui/sidebar";

interface Props {
    title: string;
    items: SectionNavItem[];
}

export default function SectionSidebar({title, items}: Props) {
    return(
        <Sidebar>
            <SidebarHeader>
               <SidebarUserMenu/>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>
                        {title}
                    </SidebarGroupLabel>
                    <SidebarMenu>
                        {items.map((item, index) => (
                            <SidebarNavigationLink item={item} key={index}/>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <BackToApp/>
            </SidebarFooter>
        </Sidebar>
    );
}