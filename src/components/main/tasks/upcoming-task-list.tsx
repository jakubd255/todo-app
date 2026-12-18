"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import { useToday } from "@/lib/hooks/use-today";
import { upcomingTasks } from "@/lib/utils/task-filters";
import TaskList from "./task-list";
import AddTask from "./add-task";
import { addDays } from "@/lib/utils/date";

export default function UpcomingTaskList() {
    const {tasks} = useTasks();
    const today = useToday();

    if(!today) return null;
    
    return(
        <div className="flex flex-col gap-5 w-full">
            <TaskList
                tasks={upcomingTasks(tasks, today)}
                showProjects
            />
            <AddTask dueDate={addDays(today, 1)}/>
        </div>
    );
}