"use client";

import ActionDialog from "@/components/kit/action-dialog";
import { useFormValues } from "@/lib/hooks/use-form-values";
import { COLORS } from "../../kit/form/color-select";
import { FieldGroup } from "@/components/kit/form/form";
import { ColorField, TextField } from "@/components/kit/form/fields";
import { useFormAction } from "@/lib/hooks/use-form-action";
import addProjectAction from "@/actions/projects/add-project";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import { useProjects } from "@/components/providers/projects-provider";
import { Project } from "@/db/schema/projects";
import updateProjectAction from "@/actions/projects/update-project";
import { generateKeyBetween } from "fractional-indexing";

export default function ProjectFormDialog({project}: {project?: Project}) {
    const {close} = useDialogControl();
    const {projects, addProject, updateProject} = useProjects();

    const {values, bind} = useFormValues({
        name: project?.name ?? "", 
        color: project?.color ?? COLORS[0].value
    });

    const position = generateKeyBetween(projects.at(-1)?.position ?? null, null);

    const [_, action, pending] = useFormAction(project ? updateProjectAction : addProjectAction, {onSuccess: (result) => {
        if(project) updateProject(project.id, values);
        else addProject(result.project);
        close();
    }});

    return(
        <ActionDialog
            title={project ? "Edit project" : "Add project"}
            action={action}
            pending={pending}
            disabled={!values.name}
        >
            <FieldGroup>
                <TextField label="Name" {...bind("name")}/>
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