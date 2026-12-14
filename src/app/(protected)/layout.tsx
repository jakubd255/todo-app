import AppSidebar from "@/components/app-sidebar";
import { SessionProvider } from "@/components/providers/session-provider";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { requireAuth } from "@/lib/auth/session";

export default async function ProtectedLayout({children}: Readonly<{children: React.ReactNode}>) {
    const {user, session} = await requireAuth();

    return(
        <SessionProvider value={{user, session}}>
            <SidebarProvider>
                <AppSidebar/>
                <SidebarInset>
                    <SidebarTrigger className="absolute top-2 left-2 z-10"/>
                    <main className="flex flex-col px-2 sm:px-4 my-10 mx-auto w-full">
                        {children}
                    </main>
                </SidebarInset>
            </SidebarProvider>
        </SessionProvider>
    );
}