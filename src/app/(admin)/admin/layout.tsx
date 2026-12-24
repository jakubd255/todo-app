import { SessionProvider } from "@/components/providers/session-provider";
import SectionSidebar from "@/components/sidebar/section-sidebar";
import { SectionNavItem } from "@/components/sidebar/sidebar-navigation-link";
import { requireAuth } from "@/lib/auth/session";
import { Home, LinkIcon, Logs, Users } from "lucide-react";
import { Metadata } from "next";
import SidebarShell from "@/components/sidebar/sidebar-shell";

export const metadata: Metadata = {
    title: `Admin`,
}

const items: SectionNavItem[] = [
    {
        label: "Dashboard",
        href: "/admin",
        icon: <Home/>,
        exact: true
    },
    {
        label: "Audit logs",
        href: "/admin/audit-logs",
        icon: <Logs/>
    },
    {
        label: "Users",
        href: "/admin/users",
        icon: <Users/>
    },
    {
        label: "OAuth accounts",
        href: "/admin/accounts",
        icon: <LinkIcon/>
    }
];

export default async function AdminLayout({children}: Readonly<{children: React.ReactNode}>) {
    const {user, session} = await requireAuth("admin:access");

    return(
        <SessionProvider value={{user, session}}>
            <SidebarShell sidebar={<SectionSidebar title="Admin" items={items}/>}>
                <div className="w-full max-w-350 mx-auto">
                    {children}
                </div>
            </SidebarShell>
        </SessionProvider>
    );
}