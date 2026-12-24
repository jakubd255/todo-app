"use client";

import ActionDialog from "@/components/kit/action-dialog";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import { useTasks } from "@/components/providers/tasks-provider";
import { useViewOptions } from "@/components/providers/view-options-provider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { exportTasksJson } from "@/lib/utils/export-tasks";
import { useState } from "react";

export default function ExportTasksDialog() {
    const {close} = useDialogControl();
    const {tasks} = useTasks();
    const {viewKey, projectId, showCompleted} = useViewOptions();
    const [includeCompleted, setIncludeCompleted] = useState(showCompleted);

    const handleExport = () => {
        const scoped = projectId
            ? tasks.filter((t) => t.projectId === projectId)
            : tasks.filter((t) => !t.projectId);

        const toExport = includeCompleted
            ? scoped
            : scoped.filter((t) => !t.completedAt);

        exportTasksJson(toExport, viewKey ?? "inbox");
        close();
    }
    
    return(
        <ActionDialog
            title="Export tasks"
            action={handleExport}
            confirmText="Download"
        >
            <Label className="flex gap-2 cursor-pointer">
                <Checkbox
                    checked={includeCompleted}
                    onCheckedChange={(checked) => setIncludeCompleted(checked === true)}
                />
                Include completed tasks
            </Label>
        </ActionDialog>
    );
}