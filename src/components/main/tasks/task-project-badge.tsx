"use client";

import { useProjects } from "@/components/providers/projects-provider";
import { MAIN_LISTS_BY_SLUG } from "@/lib/config/main-lists";
import { Hash } from "lucide-react";
import Link from "next/link";

export default function TaskProjectBadge({projectId}: {projectId: string | null}) {
    const {projects} = useProjects();

    const project = projectId ? projects.find(p => p.id === projectId) : null;
    if(projectId && !project) return null;

    const inbox = MAIN_LISTS_BY_SLUG.inbox;

    const href = project ? `/projects/${project.id}` : inbox.href;
    const label = project ? project.name : inbox.label;
    const icon = project
        ? <Hash className="size-3.5 shrink-0" style={{color: project.color}}/>
        : <inbox.icon className={`size-3.5 shrink-0 ${inbox.colorClass}`}/>;

    return(
        <Link
            href={href}
            className="flex items-center gap-1 min-w-0 text-xs text-muted-foreground hover:text-foreground"
        >
            {icon}
            <span className="truncate">
                {label}
            </span>
        </Link>
    );
}