import { SessionProvider } from "@/components/providers/session-provider";
import { requireAuth } from "@/lib/auth/session";

export default async function ProtectedLayout({children}: Readonly<{children: React.ReactNode}>) {
    const {user, session} = await requireAuth();

    return(
        <SessionProvider value={{user, session}}>
            {children}
        </SessionProvider>
    );
}