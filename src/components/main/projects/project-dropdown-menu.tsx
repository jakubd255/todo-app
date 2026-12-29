"use client";

import { Project } from "@/db/schema/projects";
import { CopyPlus, FileDown, MoreHorizontal, MoveDown, MoveUp, SquarePen, Trash2 } from "lucide-react";
import ProjectFormDialog from "./project-form-dialog";
import DeleteProjectDialog from "./delete-project-dialog";
import { cn } from "@/lib/utils/cn";
import ActionsMenu, { MenuEntry } from "@/components/kit/actions-menu";
import { SidebarMenuAction } from "@/components/ui/sidebar";
import ExportTasksDialog from "../views/export-tasks-dialog";
import useProjectActions from "@/lib/hooks/use-project-actions";

export interface ProjectDropdownMenuProps {
    project: Project;
    isFirst: boolean;
    isLast: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

export default function ProjectDropdownMenu({project, isFirst, isLast, open, onOpenChange}: ProjectDropdownMenuProps) {
    const {moveProjectUp, moveProjectDown, duplicateProject} = useProjectActions();
    
    const entries: MenuEntry[] = [
        {
            icon: MoveUp,
            label: "Move project up",
            onSelect: () => moveProjectUp(project),
            disabled: isFirst
        },
        {
            icon: MoveDown,
            label: "Move project down",
            onSelect: () => moveProjectDown(project),
            disabled: isLast
        },
        {separator: true},
        {
            icon: FileDown,
            label: "Download as JSON",
            dialog: <ExportTasksDialog projectId={project?.id}/>
        },
        {separator: true},
        {
            icon: SquarePen,
            label: "Edit project",
            dialog: <ProjectFormDialog project={project}/>
        },
        {
            icon: CopyPlus,
            label: "Duplicate project",
            onSelect: () => duplicateProject(project)
        },
        {
            icon: Trash2,
            label: "Delete project",
            destructive: true,
            dialog: <DeleteProjectDialog project={project}/>
        }
    ];

    return(
        <ActionsMenu
            entries={entries}
            open={open}
            onOpenChange={onOpenChange}
            trigger={(
                <SidebarMenuAction className={cn(
                    "opacity-0 transition-opacity group-hover/project:opacity-100",
                    "group-data-[menu-open=true]/project:opacity-100",
                    "group-data-[menu-open=true]/project:bg-sidebar-accent",
                    "group-data-[menu-open=true]/project:text-sidebar-accent-foreground",
                    "cursor-pointer"
                )}>
                    <MoreHorizontal/>
                </SidebarMenuAction>
            )}
            bare
        />
    );
}