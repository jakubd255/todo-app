"use client";

import { useViewOptions } from "@/components/providers/view-options-provider";
import ViewOptionsDropdownMenu from "./view-options-dropdown-menu";
import { useProjects } from "@/components/providers/projects-provider";

const HIDDEN_VIEWS = new Set(["completed", "today", "upcoming"]);

export default function ViewOptionsMenu() {
    const {viewKey, projectId, showCompleted, setShowCompleted} = useViewOptions();
    const {projects} = useProjects();

    if(!viewKey || HIDDEN_VIEWS.has(viewKey)) return null;

    const project = projects.find((item) => item.id === projectId);

    return(
        <ViewOptionsDropdownMenu
            showCompleted={showCompleted}
            onShowCompletedChange={setShowCompleted}
            project={project}
        />
    );
}