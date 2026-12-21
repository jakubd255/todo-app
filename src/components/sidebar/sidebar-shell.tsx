import { SidebarInset, SidebarProvider, SidebarTrigger } from "../ui/sidebar";

interface Props {
    sidebar?: React.ReactNode;
    children: React.ReactNode;
}

export default function SidebarShell({sidebar, children}: Props) {
    return(
        <SidebarProvider>
            {sidebar}
            <SidebarInset>
                <main className="flex flex-col px-2 sm:px-4 my-10 mx-auto w-full">
                    {children}
                </main>
                <div className="fixed top-2 right-4">
                    <SidebarTrigger
                        className="size-9 backdrop-blur-sm"
                        variant="outline"
                    />
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}