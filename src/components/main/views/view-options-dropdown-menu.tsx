"use client";

import ActionsMenu, { MenuEntry } from "@/components/kit/actions-menu";
import { Eye, EyeOff, SquarePen, Trash2 } from "lucide-react";
import ProjectFormDialog from "../projects/project-form-dialog";
import DeleteProjectDialog from "../projects/delete-project-dialog";
import { Project } from "@/db/schema/projects";

interface Props {
    showCompleted: boolean;
    onShowCompletedChange: (value: boolean) => void;
    project?: Project;
}

export default function ViewOptionsDropdownMenu({showCompleted, onShowCompletedChange, project}: Props) {
    const entries: MenuEntry[] = [
        {
            label: showCompleted ? "Hide completed" : "Show completed",
            icon: showCompleted ? EyeOff : Eye,
            onSelect: () => onShowCompletedChange(!showCompleted)
        },
        ...(project ? [
            {separator: true as const},
            {
                icon: SquarePen,
                label: "Edit project",
                dialog: <ProjectFormDialog project={project}/>
            },
            {
                icon: Trash2,
                label: "Delete project",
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