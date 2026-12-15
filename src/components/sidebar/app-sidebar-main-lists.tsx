import { Calendar, CalendarDays, Inbox } from "lucide-react";
import { SidebarGroup, SidebarGroupContent, SidebarMenu } from "../ui/sidebar";
import SidebarNavigationLink, { SectionNavItem } from "./sidebar-navigation-link";

const MAIN_LISTS: SectionNavItem[] = [
    {
        href: "/inbox",
        label: "Inbox",
        icon: <Inbox className="text-[#6ee7b7]"/>
    },
    {
        href: "/today",
        label: "Today",
        icon: <Calendar className="text-[#22d3ee]"/>
    },
    {
        href: "/upcoming",
        label: "Upcoming",
        icon: <CalendarDays className="text-[#f87171]"/>
    }
];

export default function AppSidebarMainLists() {
    return(
        <SidebarGroup>
            <SidebarGroupContent>
                <SidebarMenu>
                    {MAIN_LISTS.map((list, index) => (
                        <SidebarNavigationLink item={list} key={index}/>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    );
}