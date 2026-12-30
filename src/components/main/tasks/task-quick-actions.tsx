"use client";

import {
    DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal,
    DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger
} from "@/components/ui/dropdown-menu";
import { DATE_PRESETS } from "@/components/kit/form/date-picker";
import DatePickerContent from "@/components/kit/form/date-picker-content";
import { Task } from "@/db/schema/tasks";
import { TASK_PRIORITIES } from "@/lib/config/priorities";
import { cn } from "@/lib/utils/cn";
import { getDateColor, parseDate, toDateString } from "@/lib/utils/date";
import { Ellipsis, Flag, FolderInput } from "lucide-react";
import { useState } from "react";
import ProjectList from "@/components/kit/form/project-list";

export type TaskQuickPatch = Partial<Pick<Task, "dueDate" | "priority" | "projectId">>;

const ICON_ITEM = "size-8 justify-center p-0";

const keepKeys = (e: React.KeyboardEvent) => e.stopPropagation();

interface Props {
    task: Task;
    onUpdate: (patch: TaskQuickPatch) => void;
    close: () => void;
}

export const QuickDate = ({task, onUpdate, close}: Props) => {
    const [calendarOpen, setCalendarOpen] = useState(false);
    
    const current = task.dueDate ?? null;

    const setDate = (date?: Date) =>
        onUpdate({dueDate: date ? toDateString(date) : null});

    return(
        <>
            <DropdownMenuLabel>
                Date
            </DropdownMenuLabel>
            <div className="flex gap-1">
                {DATE_PRESETS.map(({label, icon: Icon, getDate}) => {
                    const date = getDate();

                    return(
                        <DropdownMenuItem
                            key={label}
                            title={label}
                            aria-label={label}
                            className={ICON_ITEM}
                            onSelect={() => setDate(date)}
                        >
                            <Icon className={cn(getDateColor(date, {variant: "text"}))}/>
                        </DropdownMenuItem>
                    );
                })}
                <DropdownMenuSub open={calendarOpen} onOpenChange={setCalendarOpen}>
                    <DropdownMenuSubTrigger
                        title="Pick a date"
                        aria-label="Pick a date"
                        className={cn(ICON_ITEM, "hover:bg-accent [&>svg:last-child]:hidden")}
                        onPointerMove={(e) => e.preventDefault()}
                    >
                        <Ellipsis/>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                        <DropdownMenuSubContent
                            className="flex max-h-(--radix-dropdown-menu-content-available-height) flex-col overflow-y-auto p-0"
                            onKeyDown={keepKeys}
                            onFocusOutside={(e) => e.preventDefault()}
                            onPointerDownOutside={() => setCalendarOpen(false)}
                        >
                            <DatePickerContent
                                selected={parseDate(current ?? "")}
                                onSelect={(date) => {
                                    setDate(date);
                                    close();
                                }}
                            />
                        </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                </DropdownMenuSub>
            </div>
        </>
    );
}

export const QuickPriority = ({task, onUpdate}: Omit<Props, "close">) => {
    return(
        <>
            <DropdownMenuLabel>
                Priority
            </DropdownMenuLabel>
            <div className="flex gap-1 px-1">
                {TASK_PRIORITIES.map((priority) => (
                    <DropdownMenuItem
                        key={priority.value}
                        title={priority.label}
                        aria-label={priority.label}
                        className={ICON_ITEM}
                        onSelect={() => onUpdate({priority: priority.value})}
                    >
                        <Flag className={cn(priority.colorClass, priority.fillClass)}/>
                    </DropdownMenuItem>
                ))}
            </div>
        </>
    );
}

export const MoveToProject = ({task, onUpdate, close}: Props) => {
    const [projectsOpen, setProjectsOpen] = useState(false);
    
    return(
        <DropdownMenuSub open={projectsOpen} onOpenChange={setProjectsOpen}>
            <DropdownMenuSubTrigger
                className="gap-2 hover:bg-accent [&>svg:last-child]:hidden"
                onPointerMove={(e) => e.preventDefault()}
            >
                <FolderInput/>
                Move to...
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
                <DropdownMenuSubContent
                    className="w-64 p-0"
                    onKeyDown={keepKeys}
                    onPointerEnter={(e) => e.currentTarget.querySelector("input")?.focus()}
                    onFocusOutside={(e) => e.preventDefault()}
                    onPointerDownOutside={() => setProjectsOpen(false)}
                >
                    <ProjectList
                        value={task.projectId ?? ""}
                        onSelect={(projectId) => {
                            onUpdate({projectId: projectId || null});
                            close();
                        }}
                    />
                </DropdownMenuSubContent>
            </DropdownMenuPortal>
        </DropdownMenuSub>
    );
}