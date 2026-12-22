"use client";

import { Separator } from "@/components/ui/separator";
import { ReactNode, useEffect, useRef, useState } from "react";
import StickyPageHeader from "./sticky-page-header";

interface Props {
    title: string;
    description?: string | null;
    icon?: ReactNode;
    actions?: ReactNode;
    children?: ReactNode;
}

export default function PageHeader({title, description, icon, actions, children}: Props) {
    const sentinelRef = useRef<HTMLDivElement>(null);
    const [isScrolledPast, setIsScrolledPast] = useState(false);

    useEffect(() => {
        const update = () => {
            const el = sentinelRef.current;
            if (!el) return;

            const rect = el.getBoundingClientRect();
            setIsScrolledPast(rect.bottom <= 8);
        };

        update();

        window.addEventListener("scroll", update, { passive: true, capture: true });
        window.addEventListener("resize", update, { passive: true });

        return () => {
            window.removeEventListener("scroll", update, true);
            window.removeEventListener("resize", update);
        };
    }, []);

    return(
        <>
            <StickyPageHeader
                title={title}
                icon={icon}
                actions={!isScrolledPast ? undefined : actions}
                visible={isScrolledPast}
            />
            <div className="flex flex-col gap-3 items-center">
                <div className="flex flex-col gap-2 w-full">
                    <div ref={sentinelRef} className="flex items-center gap-2 w-full">
                        <h1 className="text-4xl font-bold flex gap-2 items-center min-w-0">
                            {icon}
                            <span className="truncate">
                                {title}
                            </span>
                        </h1>
                        {actions && !isScrolledPast && (
                            <div className="ml-auto shrink-0">
                                {actions}
                            </div>
                        )}
                    </div>
                    {description && (
                        <p className="py-0 whitespace-pre-line text-muted-foreground text-sm">
                            {description}
                        </p>
                    )}
                    <Separator />
                </div>
                {children}
            </div>
        </>
    );
}