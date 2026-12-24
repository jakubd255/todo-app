"use client";

import ActionDialog from "@/components/kit/action-dialog";
import { useFormValues } from "@/lib/hooks/use-form-values";
import { COLORS } from "@/components/kit/form/color-select";
import { FieldGroup } from "@/components/kit/form/form";
import { ColorField, TextareaField, TextField } from "@/components/kit/form/fields";
import { useFormAction } from "@/lib/hooks/use-form-action";
import addProjectAction from "@/actions/projects/add-project";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import { useProjects } from "@/components/providers/projects-provider";
import { Project } from "@/db/schema/projects";
import updateProjectAction from "@/actions/projects/update-project";
import { positionAtEnd } from "@/lib/utils/position";
import { useRouter } from "next/navigation";

export default function ProjectFormDialog({project}: {project?: Project}) {
    const {close} = useDialogControl();
    const {addProject, updateProject, projects} = useProjects();
    const router = useRouter();

    const {values, bind} = useFormValues({
        name: project?.name ?? "",
        description: project?.description ?? "",
        color: project?.color ?? COLORS[0].value
    });

    const position = positionAtEnd(projects);

    const [_, action, pending] = useFormAction(project ? updateProjectAction : addProjectAction, {
        onStart: () => {
            if(!project) return;

            updateProject(project.id, values);
            close();
        },
        onSuccess: (result) => {
            if(project) return;
           
            addProject(result.project);
            close();
            router.push(`/project/${result.project.id}`);
        },
        onError: () => {
            if(project) updateProject(project.id, project);
        }
    });

    return(
        <ActionDialog
            title={project ? "Edit project" : "Add project"}
            action={action}
            pending={pending}
            disabled={!values.name}
        >
            <FieldGroup>
                <TextField label="Name" {...bind("name")}/>
                <TextareaField label="Description" {...bind("description")}/>
                <ColorField label="Color" {...bind("color")}/>
                {project ? (
                    <input type="hidden" name="id" value={project.id} hidden/>
                ) : (
                    <input type="hidden" name="position" value={position} hidden/>
                )}
            </FieldGroup>
        </ActionDialog>
    );
}