"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

export type ViewKey = `project:${string}` | "inbox" | "today" | "upcoming" | "completed" | null;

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

export type SortOption = "manual" | "dueDate" | "createdAt" | "priority" | "title";
export type DateFilter = "all" | "today" | "week" | "next7" | "month" | "next30" | "none";
export type CreatedFilter = "all" | "today" | "last7" | "last30";

export type ViewSettings = {
    showCompleted: boolean;
    sort: SortOption;
    date: DateFilter;
    created: CreatedFilter;
    priorities: number[];
}

const DEFAULT_SETTINGS: ViewSettings = {
    showCompleted: false,
    sort: "manual",
    date: "all",
    created: "all",
    priorities: []
}

type ViewOptionsContextValue = ViewSettings & {
    viewKey: ViewKey;
    projectId: string | null;
    activeCount: number;
    setOption: <K extends keyof ViewSettings>(key: K, value: ViewSettings[K]) => void;
    resetOptions: () => void;
}

const ViewOptionsContext = createContext<ViewOptionsContextValue | undefined>(undefined);

export function ViewOptionsProvider({children}: {children: React.ReactNode}) {
    const pathname = usePathname();
    const isTask = pathname.startsWith("/task/");
    const [lastPathname, setLastPathname] = useState(pathname);

    if(!isTask && pathname !== lastPathname) setLastPathname(pathname);

    const viewPathname = isTask ? lastPathname : pathname;
    const {key: viewKey, projectId} = useMemo(() => getViewInfoFromPathname(viewPathname), [viewPathname]);

    const [byView, setByView] = useState<Record<string, ViewSettings>>({});

    const settings = (viewKey && byView[viewKey]) || DEFAULT_SETTINGS;

    const setOption = useCallback(<K extends keyof ViewSettings>(key: K, value: ViewSettings[K]) => {
        if(!viewKey) return;
        setByView(prev => ({
            ...prev,
            [viewKey]: {...(prev[viewKey] ?? DEFAULT_SETTINGS), [key]: value}
        }));
    }, [viewKey]);

    const resetOptions = useCallback(() => {
        if(!viewKey) return;
        setByView(prev => ({...prev, [viewKey]: DEFAULT_SETTINGS}));
    }, [viewKey]);

    const activeCount = [
        settings.showCompleted,
        settings.sort !== "manual",
        settings.date !== "all",
        settings.created !== "all",
        settings.priorities.length > 0
    ].filter(Boolean).length;

    const contextValue = useMemo(
        () => ({...settings, viewKey, projectId, activeCount, setOption, resetOptions}),
        [settings, viewKey, projectId, activeCount, setOption, resetOptions]
    );
    
    return(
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