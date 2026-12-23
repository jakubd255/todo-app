"use client";

import { cn } from "@/lib/utils/cn";
import { ReactNode } from "react";

interface Props {
    title: string;
    icon?: ReactNode;
    actions?: ReactNode;
    visible: boolean;
}

export default function StickyPageHeader({title, icon, actions, visible}: Props) {
    return(
        <div
            aria-hidden={!visible}
            className={cn(
                "fixed top-0 right-0 left-0 z-10 border-b bg-background/80 backdrop-blur-sm",
                "md:left-(--sidebar-width) px-2 sm:px-4",
                visible
                    ? "translate-y-0 opacity-100 pointer-events-auto"
                    : "-translate-y-full opacity-0 pointer-events-none"
            )}
        >
            <div className="mx-auto flex h-13 w-full max-w-250 items-center gap-2">
                <div className="flex min-w-0 items-center gap-2">
                    {icon}
                    <span className="text-2xl truncate font-semibold">
                        {title}
                    </span>
                </div>
                {actions && (
                    <div className="ml-auto shrink-0">
                        {actions}
                    </div>
                )}
            </div>
        </div>
    );
}