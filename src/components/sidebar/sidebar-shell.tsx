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
                <SidebarTrigger className="absolute top-2 left-2 z-10"/>
                <main className="flex flex-col px-2 sm:px-4 my-10 mx-auto w-full">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}