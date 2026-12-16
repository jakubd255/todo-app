import { ProjectsProvider } from "@/components/providers/projects-provider";
import AppSidebar from "@/components/sidebar/app-sidebar";
import SidebarShell from "@/components/sidebar/sidebar-shell";
import { getProjectsByWorkspaceId } from "@/db/queries/projects";
import { requireAuth } from "@/lib/auth/session";
import { getActiveWorkspace } from "@/service/workspace/active";

export default async function MainLayout({children}: Readonly<{children: React.ReactNode}>) {
    const {user} = await requireAuth();
    const {active} =  await getActiveWorkspace(user.id);

    const projects = await getProjectsByWorkspaceId(active.id);
    
    return(
        <ProjectsProvider value={{projects}}>
            <SidebarShell sidebar={<AppSidebar/>}>
                <div className="w-full max-w-250 mx-auto">
                    {children}
                </div>
            </SidebarShell>
        </ProjectsProvider>
    );
}