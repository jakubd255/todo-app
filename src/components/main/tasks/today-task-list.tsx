"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import { useToday } from "@/lib/hooks/use-today";
import { dueTodayTasks, overdueTasks } from "@/lib/utils/task-filters";
import TaskList from "./task-list";
import AddTask from "./add-task";

export default function TodayTaskList() {
    const {tasks} = useTasks();
    const today = useToday();

    if(!today) return null;
        
    return(
        <div className="flex flex-col gap-5 w-full">
            <TaskList
                title="Overdue"
                tasks={overdueTasks(tasks, today)}
                showProjects
                hideEmpty
            />
            <TaskList
                title="Today"
                tasks={dueTodayTasks(tasks, today)}
                showProjects
            />
            <AddTask dueDate={today}/>
        </div>
    );
}