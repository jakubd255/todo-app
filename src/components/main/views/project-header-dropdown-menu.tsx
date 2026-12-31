"use client";

import ActionsMenu, { MenuEntry } from "@/components/kit/actions-menu";
import { useProjects } from "@/components/providers/projects-provider";
import { useViewOptions } from "@/components/providers/view-options-provider";
import { CopyPlus, FileDown, SquarePen, Trash2 } from "lucide-react";
import ExportTasksDialog from "./export-tasks-dialog";
import ProjectFormDialog from "../projects/project-form-dialog";
import DeleteProjectDialog from "../projects/delete-project-dialog";
import useProjectActions from "@/lib/hooks/use-project-actions";

const HIDDEN_VIEWS = new Set(["completed", "today", "upcoming"]);

export default function ProjectHeaderDropdownMenu() {
    const {viewKey, projectId, showCompleted} = useViewOptions();
    const {projects} = useProjects();
    const {duplicateProject} = useProjectActions();

    if(!viewKey || HIDDEN_VIEWS.has(viewKey)) return null;

    const project = projects.find(item => item.id === projectId);

    const entries: MenuEntry[] = [
        {
            icon: FileDown,
            label: "Download as JSON",
            dialog: (
                <ExportTasksDialog
                    projectId={project?.id}
                    showCompleted={showCompleted}
                />
            )
        },
        ...(project ? [
            {separator: true as const},
            {
                icon: SquarePen,
                label: "Edit",
                dialog: <ProjectFormDialog project={project}/>
            },
            {
                icon: CopyPlus,
                label: "Duplicate",
                onSelect: () => duplicateProject(project)
            },
            {
                icon: Trash2,
                label: "Delete",
                destructive: true,
                dialog: <DeleteProjectDialog project={project}/>
            }
        ] : [])
    ];

    return(
        <ActionsMenu
            entries={entries}
            triggerVariant="outline"
        />
    );
}