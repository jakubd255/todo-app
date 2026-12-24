"use client";

import { Task } from "@/db/schema/tasks";
import { useTasks } from "../providers/tasks-provider";
import { useMemo } from "react";
import { CommandGroup } from "../ui/command";
import TaskProjectBadge from "../main/tasks/task-project-badge";
import { Square, SquareCheck } from "lucide-react";
import { countCompletedMatches, searchOpenTasks } from "@/lib/utils/search";
import SidebarSearchItem from "./sidebar-search-item";

interface Props {
    query: string;
    onSelectTask: (task: Task) => void;
    onNavigate: () => void;
}

export default function SidebarSearchTasks({query, onSelectTask, onNavigate}: Props) {
    const {tasks} = useTasks();
    const results = useMemo(() => searchOpenTasks(tasks, query).items, [tasks, query]);
    const completedCount = useMemo(() => countCompletedMatches(tasks, query), [tasks, query]);

    if(!results.length && !completedCount) return null;

    return(
        <CommandGroup heading="Tasks">
            {results.map(task => (
                 <SidebarSearchItem
                    key={task.id}
                    value={`${task.title} ${task.description ?? ""} ${task.id}`}
                    icon={<Square/>}
                    label={task.title}
                    badge={<TaskProjectBadge projectId={task.projectId} disableLink/>}
                    onSelect={() => onSelectTask(task)}
                />
            ))}
            {completedCount > 0 && (
                <SidebarSearchItem
                    value="§§§"
                    href={`/search/${encodeURIComponent(query.trim())}`}
                    icon={<SquareCheck/>}
                    label={"Search completed tasks"}
                    onSelect={onNavigate}
                    forceMount
                />
            )}
        </CommandGroup>
    );
}