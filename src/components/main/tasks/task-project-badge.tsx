"use client";

import { useProjects } from "@/components/providers/projects-provider";
import { MAIN_LISTS_BY_SLUG } from "@/lib/config/main-lists";
import { cn } from "@/lib/utils/cn";
import Link from "next/link";
import ProjectIcon from "../projects/project-icon";

interface Props {
    projectId: string | null;
    disableLink?: boolean;
}

export default function TaskProjectBadge({projectId, disableLink}: Props) {
    const {projects} = useProjects();

    const project = projectId ? projects.find(p => p.id === projectId) : null;
    if(projectId && !project) return null;

    const inbox = MAIN_LISTS_BY_SLUG.inbox;

    const href = project ? `/project/${project.id}` : inbox.href;
    const label = project ? project.name : inbox.label;
    const icon = <ProjectIcon project={project ?? null} className="size-3.5! shrink-0"/>;

    const className = cn(
        "flex items-center gap-1 min-w-0 text-xs! text-muted-foreground",
        !disableLink && "hover:text-foreground"
    );

    const content = (
        <>
            {icon}
            <span className="truncate">
                {label}
            </span>
        </>
    );

    if(disableLink) return(
        <span className={className}>
            {content}
        </span>
    );

    return(
        <Link href={href} className={className}>
            {content}
        </Link>
    );
}