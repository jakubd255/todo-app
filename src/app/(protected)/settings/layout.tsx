import SidebarShell from "@/components/sidebar/sidebar-shell";
import SectionSidebar from "@/components/sidebar/section-sidebar";
import { SectionNavItem } from "@/components/sidebar/sidebar-navigation-link";
import { ClipboardClock, LinkIcon, Settings, User } from "lucide-react";

const items: SectionNavItem[] = [
    {
        label: "Profile",
        href: "/settings/profile",
        icon: <User/>
    },
    {
        label: "Account",
        href: "/settings/account",
        icon: <Settings/>
    },
    {
        label: "Connected accounts",
        href: "/settings/connected-accounts",
        icon: <LinkIcon/>
    },
    {
        label: "Sessions",
        href: "/settings/sessions",
        icon: <ClipboardClock/>
    }
];

export default function SettingsLayout({children}: Readonly<{children: React.ReactNode}>) {
    return(
        <SidebarShell sidebar={<SectionSidebar title="Settings" items={items}/>}>
            <div className="w-full max-w-3xl mx-auto">
                {children}
            </div>
        </SidebarShell>
    );
}