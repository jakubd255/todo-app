import DisplayDropdownMenu from "../main/views/display-dropdown-menu";
import ProjectHeaderDropdownMenu from "../main/views/project-header-dropdown-menu";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "../ui/sidebar";

interface Props {
    sidebar?: React.ReactNode;
    children: React.ReactNode;
    showViewOptions?: boolean;
}

export default function SidebarShell({sidebar, children, showViewOptions}: Props) {
    return(
        <SidebarProvider>
            {sidebar}
            <SidebarInset>
                <main className="flex flex-col px-2 sm:px-4 my-10 mx-auto w-full">
                    {children}
                </main>
                <div className="fixed top-2 right-4 flex items-center gap-2 z-20 print:hidden">
                    {showViewOptions && (
                        <>
                            <DisplayDropdownMenu/>
                            <ProjectHeaderDropdownMenu/>
                        </>
                    )}
                    <SidebarTrigger
                        className="size-9 backdrop-blur-sm"
                        variant="outline"
                    />
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}