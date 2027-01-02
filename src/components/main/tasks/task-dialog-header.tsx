"use client";

import { useProjects } from "@/components/providers/projects-provider";
import { useTasks } from "@/components/providers/tasks-provider";
import ProjectIcon from "../projects/project-icon";
import { MAIN_LISTS_BY_SLUG } from "@/lib/config/main-lists";
import Link from "next/link";

export default function TaskDialogHeader({id}: {id: string}) {
    const {tasks} = useTasks();
    const {projects} = useProjects();

    const task = tasks.find(t => t.id === id);
    const project = projects.find(p => p.id === task?.projectId);

    const {label, colorClass, icon: Icon} = MAIN_LISTS_BY_SLUG["inbox"];

    return(
        <div className="flex h-12 shrink-0 items-center border-b px-4 pr-12">
            <Link
                href={project ? `/project/${project.id}` : "/inbox"}
                className="flex min-w-0 items-center gap-2 text-base font-medium hover:underline [&_svg]:size-4.5 [&_svg]:shrink-0"
            >
                {project ? (
                    <>
                        <ProjectIcon project={project}/>
                        <span className="truncate">
                            {project.name}
                        </span>
                    </>
                ) : (
                    <>
                        <Icon className={colorClass}/>
                        <span className="truncate">
                            {label}
                        </span>
                    </>
                )}
            </Link>
        </div>
    );
}