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

    const overdue = overdueTasks(tasks, today);
    const dueToday = dueTodayTasks(tasks, today);
        
    return(
        <div className="flex flex-col gap-5 w-full">
            <TaskList
                title={"Overdue"}
                tasks={overdue}
                showProjects
                hideEmpty
            />
            <TaskList
                title={overdue.length > 0 ? "Today" : undefined}
                tasks={dueToday}
                hideEmpty={overdue.length > 0}
                showProjects
                hideDate
            />
            <AddTask dueDate={today}/>
        </div>
    );
}