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

export type ViewInfo = {
    key: ViewKey;
    projectId: string | null;
}

export const getViewInfoFromPathname = (pathname: string): ViewInfo => {
    const projectMatch = pathname.match(/^\/project\/([^/]+)$/);
    if(projectMatch) {
        const projectId = projectMatch[1];
        return {key: `project:${projectId}`, projectId};
    }

    if(pathname === "/inbox") return {key: "inbox", projectId: null};
    if(pathname === "/today") return {key: "today", projectId: null};
    if(pathname === "/upcoming") return {key: "upcoming", projectId: null};
    if(pathname === "/completed") return {key: "completed", projectId: null};

    return {key: null, projectId: null};
}

type ViewOptionsContextValue = {
    viewKey: ViewKey;
    projectId: string | null;
    showCompleted: boolean;
    setShowCompleted: (value: boolean) => void;
    toggleShowCompleted: () => void;
}

const ViewOptionsContext = createContext<ViewOptionsContextValue | undefined>(undefined);

export function ViewOptionsProvider({children}: {children: React.ReactNode}) {
    const pathname = usePathname();
    const {key: viewKey, projectId} = useMemo(() => getViewInfoFromPathname(pathname), [pathname])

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
            projectId,
            showCompleted,
            setShowCompleted,
            toggleShowCompleted
        }),
        [viewKey, projectId, showCompleted, setShowCompleted, toggleShowCompleted]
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