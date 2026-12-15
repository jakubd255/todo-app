import { Project } from "@/db/schema/projects";
import ActionsMenu from "../kit/actions-menu";
import { MoreHorizontal, SquarePen, Trash2 } from "lucide-react";
import { SidebarMenuAction } from "../ui/sidebar";
import ProjectFormDialog from "../main/projects/project-form-dialog";
import DeleteProjectDialog from "../main/projects/delete-project-dialog";

export default function ProjectDropdownMenu({project}: {project: Project}) {
    const entries = [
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
    ];

    return(
        <ActionsMenu
            entries={entries}
            trigger={(
                <SidebarMenuAction>
                    <MoreHorizontal/>
                </SidebarMenuAction>
            )}
            bare
        />
    );
}