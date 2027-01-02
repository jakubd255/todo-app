import BulkTaskActionsBar from "@/components/main/tasks/bulk-task-actions-bar";
import { ProjectsProvider } from "@/components/providers/projects-provider";
import { SelectionProvider } from "@/components/providers/selection-provider";
import { TasksProvider } from "@/components/providers/tasks-provider";
import { ViewOptionsProvider } from "@/components/providers/view-options-provider";
import AppSidebar from "@/components/sidebar/app-sidebar";
import SidebarShell from "@/components/sidebar/sidebar-shell";
import { getProjectsByWorkspaceId } from "@/db/queries/projects";
import { getVisibleTasks } from "@/db/queries/tasks";
import { requireAuth } from "@/lib/auth/session";
import { getActiveWorkspace } from "@/service/workspace/active";

export default async function MainLayout({children, modal}: Readonly<{children: React.ReactNode; modal: React.ReactNode}>) {
    const {user} = await requireAuth();
    const {active} =  await getActiveWorkspace(user.id);

    const [projects, tasks] = await Promise.all([
        getProjectsByWorkspaceId(active.id),
        getVisibleTasks(user.id, active.id)
    ]);
    
    return(
        <ProjectsProvider value={{projects}}>
            <TasksProvider value={{tasks}}>
                <ViewOptionsProvider>
                    <SelectionProvider>
                        <SidebarShell sidebar={<AppSidebar/>} showViewOptions>
                            <div className="w-full max-w-250 mx-auto">
                                {children}
                                {modal}
                            </div>
                        </SidebarShell>
                        <BulkTaskActionsBar/>
                    </SelectionProvider>
                </ViewOptionsProvider>
            </TasksProvider>
        </ProjectsProvider>
    );
}