"use client";

import DialogLauncher from "@/components/kit/dialog-launcher";
import { Plus } from "lucide-react";
import TaskFormDialog from "./task-form-dialog";

interface Props {
    projectId?: string;
    dueDate?: string;
}

export default function AddTask({projectId, dueDate}: Props) {
    return(
        <DialogLauncher trigger={{
            text: "Add task", 
            icon: Plus, 
            className: "mr-auto print:hidden"
        }}>
            <TaskFormDialog 
                projectId={projectId} 
                dueDate={dueDate}
            />
        </DialogLauncher>
    );
}