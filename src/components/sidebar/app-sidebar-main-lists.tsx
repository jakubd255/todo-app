import { SidebarGroup, SidebarGroupContent, SidebarMenu } from "../ui/sidebar";
import SidebarNavigationLink from "./sidebar-navigation-link";
import { MAIN_LISTS } from "@/lib/config/main-lists";

export default function AppSidebarMainLists() {
    return(
        <SidebarGroup>
            <SidebarGroupContent>
                <SidebarMenu>
                    {MAIN_LISTS.map((list, index) => (
                        <SidebarNavigationLink 
                            item={{
                                href: list.href,
                                label: list.label,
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