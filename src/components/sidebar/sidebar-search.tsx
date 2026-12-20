"use client";

import { useState } from "react";
import { SidebarMenuButton, SidebarMenuItem, useSidebar } from "../ui/sidebar";
import { Search } from "lucide-react";
import { CommandDialog } from "../ui/command";
import SidebarSearchDialog, { SearchActions } from "./sidebar-search-dialog";
import DialogLauncher from "../kit/dialog-launcher";
import ProjectFormDialog from "../main/projects/project-form-dialog";
import TaskFormDialog from "../main/tasks/task-form-dialog";
import { Task } from "@/db/schema/tasks";

type FormDialog =
    | {type: "create-task"}
    | {type: "create-project"}
    | {type: "edit-task"; task: Task};

export default function SidebarSearch() {
    const {setOpenMobile} = useSidebar();
    const [open, setOpen] = useState(false);
    const [formDialog, setFormDialog] = useState<FormDialog | null>(null);

    const close = () => {
        setOpen(false);
        setOpenMobile(false);
    }

    const openForm = (next: FormDialog) => {
        close();
        setTimeout(() => setFormDialog(next), 0);
    }

    const actions: SearchActions = {
        close,
        createTask: () => openForm({type: "create-task"}),
        createProject: () => openForm({type: "create-project"}),
        editTask: (task) => openForm({type: "edit-task", task})
    }

    return(
        <>
            <SidebarMenuItem>
                <SidebarMenuButton
                    onClick={() => setOpen(true)}
                    className="cursor-pointer"
                >
                    <Search/>
                    <span>
                        Search
                    </span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <CommandDialog
                open={open}
                onOpenChange={setOpen}
                showCloseButton={false}
            >
                <SidebarSearchDialog actions={actions}/>
            </CommandDialog>
            <DialogLauncher
                open={!!formDialog}
                onOpenChange={(value) => !value && setFormDialog(null)}
            >
                {formDialog?.type === "create-task" && <TaskFormDialog/>}
                {formDialog?.type === "create-project" && <ProjectFormDialog/>}
                {formDialog?.type === "edit-task" && (
                    <TaskFormDialog key={formDialog.task.id} task={formDialog.task}/>
                )}
            </DialogLauncher>
        </>
    );
}