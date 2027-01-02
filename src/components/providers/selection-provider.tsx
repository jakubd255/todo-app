"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useViewOptions } from "./view-options-provider";

type ContextType = {
    selected: Set<string>;
    toggle: (id: string) => void;
    clear: () => void;
}

const SelectionContext = createContext<ContextType | undefined>(undefined);

export function SelectionProvider({children}: {children: React.ReactNode}) {
    const {viewKey, showCompleted, date, created, priorities} = useViewOptions();
    const [selected, setSelected] = useState(new Set<string>());

    const resetKey = [viewKey, showCompleted, date, created, ...priorities].join("|");
    const [lastKey, setLastKey] = useState(resetKey);

    if(resetKey !== lastKey) {
        setLastKey(resetKey);
        setSelected(new Set());
    }

    const toggle = (id: string) => setSelected(prev => {
        const next = new Set(prev);
        if(!next.delete(id)) next.add(id);
        return next;
    });

    const clear = () => setSelected(new Set());

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if(e.defaultPrevented) return;
            const target = e.target as HTMLElement | null;
            if(target?.closest("input, textarea, [contenteditable=true], [role=dialog], [role=menu]")) return;

            if(e.key === "Escape") {
                setSelected(new Set());
                return;
            }

            if((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "a") {
                const ids = [...document.querySelectorAll<HTMLElement>("[data-task-id]")]
                    .map(el => el.dataset.taskId)
                    .filter((id): id is string => Boolean(id));
                if(!ids.length) return;

                e.preventDefault();
                setSelected(new Set(ids));
            }
        }

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    useEffect(() => {
        if(selected.size === 0) return;

        const onPointerDown = (e: PointerEvent) => {
            const target = e.target as HTMLElement | null;
            if(!target) return;

            if(
                target.closest([
                    "[data-task-id]",
                    "[data-bulk-toolbar]",
                    "[role='dialog']",
                    "[role='menu']",
                    "[role='listbox']",
                    "[data-radix-popper-content-wrapper]",
                    "[data-slot='select-content']",
                ].join(", "))
            ) return;

            setSelected(new Set());
        }

        document.addEventListener("pointerdown", onPointerDown);
        return () => document.removeEventListener("pointerdown", onPointerDown);
    }, [selected.size]);

    return(
        <SelectionContext.Provider value={{selected, toggle, clear}}>
            {children}
        </SelectionContext.Provider>
    );
}

export const useSelection = () => {
    const context = useContext(SelectionContext);
    if(!context) throw new Error("useSelection must be used within SelectionProvider");
    return context;
}