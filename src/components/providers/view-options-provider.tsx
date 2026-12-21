"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

export type ViewKey =
    | `project:${string}`
    | "inbox"
    | "today"
    | "upcoming"
    | "completed"
    | null;

export const getViewKeyFromPathname = (pathname: string): ViewKey => {
    const projectMatch = pathname.match(/^\/project\/([^/]+)$/);
    if (projectMatch) return `project:${projectMatch[1]}`;

    if (pathname === "/inbox") return "inbox";
    if (pathname === "/today") return "today";
    if (pathname === "/upcoming") return "upcoming";
    if (pathname === "/completed") return "completed";

    return null;
}

type ViewOptionsContextValue = {
    viewKey: ViewKey;
    showCompleted: boolean;
    setShowCompleted: (value: boolean) => void;
    toggleShowCompleted: () => void;
}

const ViewOptionsContext = createContext<ViewOptionsContextValue | undefined>(undefined);

export function ViewOptionsProvider({children}: {children: React.ReactNode}) {
    const pathname = usePathname();
    const viewKey = useMemo(() => getViewKeyFromPathname(pathname), [pathname]);

    const [byView, setByView] = useState<Record<string, boolean>>({});

    const showCompleted = viewKey ? (byView[viewKey] ?? false) : false;

    const setShowCompleted = useCallback(
        (value: boolean) => {
            if(!viewKey) return;
            setByView((prev) => ({...prev, [viewKey]: value}));
        },
        [viewKey]
    );

    const toggleShowCompleted = useCallback(() => {
        if(!viewKey) return;
        setByView((prev) => ({...prev, [viewKey]: !(prev[viewKey] ?? false)}));
    }, [viewKey]);

    const contextValue = useMemo(
        () => ({
            viewKey,
            showCompleted,
            setShowCompleted,
            toggleShowCompleted
        }),
        [viewKey, showCompleted, setShowCompleted, toggleShowCompleted]
    );

    return (
        <ViewOptionsContext.Provider value={contextValue}>
            {children}
        </ViewOptionsContext.Provider>
    );
}

export function useViewOptions() {
    const ctx = useContext(ViewOptionsContext);
    if(!ctx) {
        throw new Error("useViewOptions must be used within ViewOptionsProvider");
    }
    return ctx;
}