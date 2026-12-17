"use client";

import deleteProjectAction from "@/actions/projects/delete-project";
import ActionDialog from "@/components/kit/action-dialog";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import { useProjects } from "@/components/providers/projects-provider";
import { Project } from "@/db/schema/projects";
import { useFormAction } from "@/lib/hooks/use-form-action";
import { usePathname, useRouter } from "next/navigation";

export default function DeleteProjectDialog({project}: {project: Project}) {
    const {close} = useDialogControl();
    const {deleteProject} = useProjects();
    const pathname = usePathname();
    const router = useRouter();

    const onStart = () => {
        if(pathname.startsWith(`/project/${project.id}`)) {
            router.replace("/inbox");
        }
        deleteProject(project.id);
        close();
    }

    const [_, action] = useFormAction(deleteProjectAction.bind(null, project.id), {onStart});

    return(
        <ActionDialog 
            title="Delete project"
            description={`This will permanently delete "${project.name}" and all of its tasks. This action cannot be undone.`}
            action={action}
            variant="destructive"
        />
    );
}