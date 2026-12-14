import AppSidebar from "@/components/sidebar/app-sidebar";
import SidebarShell from "@/components/sidebar/sidebar-shell";

export default function MainLayout({children}: Readonly<{children: React.ReactNode}>) {
    return(
        <SidebarShell sidebar={<AppSidebar/>}>
            {children}
        </SidebarShell>
    );
}