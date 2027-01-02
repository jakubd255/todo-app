"use client";

import ActionDialog from "@/components/kit/action-dialog";
import ActionsMenu from "@/components/kit/actions-menu";
import DialogLauncher from "@/components/kit/dialog-launcher";
import { useSelection } from "@/components/providers/selection-provider";
import { useTasks } from "@/components/providers/tasks-provider";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils/cn";
import { Calendar, CopyPlus, FolderInput, SquareCheckBig, Trash2, Undo2, X } from "lucide-react";
import { useState } from "react";
import { QuickPriority, TaskQuickPatch } from "./task-quick-actions";
import DatePickerContent from "@/components/kit/form/date-picker-content";
import { toDateString } from "@/lib/utils/date";
import ProjectList from "@/components/kit/form/project-list";
import { Task } from "@/db/schema/tasks";
import ToolbarPopover from "@/components/kit/toolbar-popover";
import useTaskActions from "@/lib/hooks/use-task-actions";

type Panel = "date" | "project" | "menu" | "delete";

export default function BulkTaskActionsBar() {
    const {tasks} = useTasks();
    const {selected, clear} = useSelection();

    const list = tasks.filter(t => selected.has(t.id));
    if(!list.length) return null;

    return(<Toolbar list={list} clear={clear}/>);
}

function Toolbar({list, clear}: {list: Task[]; clear: () => void}) {
    const {updateTasks, setTasksDone, duplicateTasks, deleteTasks} = useTaskActions();
    const [panel, setPanel] = useState<Panel | null>(null);

    const allOpen = list.every(t => !t.completedAt);
    const allCompleted = list.every(t => !!t.completedAt);

    const control = (name: Panel) => ({
        open: panel === name,
        onOpenChange: (open: boolean) => setPanel(current => {
            if(open) return name;
            return current === name ? null : current;
        })
    });

    const setDueDate = (date?: Date) => {
        updateTasks(list, {dueDate: date ? toDateString(date) : null}, "Date updated");
        clear();
    }

    const setProject = (projectId: string) => {
        updateTasks(list, {projectId: projectId || null}, "Tasks moved");
        clear();
    }

    const setPriority = (patch: TaskQuickPatch) => {
        updateTasks(list, patch, "Priority updated");
        clear();
    }

    const setDone = (done: boolean) => {
        setTasksDone(list, done);
        clear();
    }

    const duplicate = () => {
        duplicateTasks(list);
        clear();
    }

    const remove = () => {
        deleteTasks(list);
        clear();
    }

    return(
        <div
            data-bulk-toolbar
            className={cn(
                "fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-wrap gap-2 items-center",
                "justify-center w-max max-w-[95vw] rounded-lg border bg-popover p-2 shadow-lg"
            )}
        >
            <Button variant="ghost" onClick={clear}>
                <X/> {list.length} selected
            </Button>
            <Separator
                orientation="vertical"
                className="data-[orientation=vertical]:h-6"
            />
            <ToolbarPopover
                {...control("date")}
                icon={Calendar}
                label="Date"
                disabled={!allOpen}
            >
                <DatePickerContent onSelect={setDueDate}/>
            </ToolbarPopover>
            <ToolbarPopover
                {...control("project")}
                icon={FolderInput}
                label="Move to..."
                disabled={!allOpen}
            >
                <ProjectList
                    showSelection={false}
                    onSelect={setProject}
                />
            </ToolbarPopover>
            <Button
                variant="ghostDestructive"
                onClick={() => setPanel("delete")}
            >
                <Trash2/>
                Delete
            </Button>
            <ActionsMenu
                {...control("menu")}
                disabled={!allOpen && !allCompleted}
                entries={allOpen ? [
                    {
                        key: "priority",
                        render: () => <QuickPriority task={list[0]} onUpdate={setPriority}/>
                    },
                    {separator: true},
                    {
                        label: "Complete",
                        icon: SquareCheckBig,
                        onSelect: () => setDone(true)
                    },
                    {
                        label: "Duplicate",
                        icon: CopyPlus,
                        onSelect: duplicate
                    }
                ] : [
                    {
                        label: "Uncomplete",
                        icon: Undo2,
                        onSelect: () => setDone(false)
                    }
                ]}
            />
            <DialogLauncher {...control("delete")}>
                <ActionDialog
                    title="Delete tasks"
                    description={`This will permanently delete ${list.length} tasks. This action cannot be undone.`}
                    variant="destructive"
                    action={remove}
                />
            </DialogLauncher>
        </div>
    );
}