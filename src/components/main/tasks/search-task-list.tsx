"use client";

import { searchTasks } from "@/lib/utils/search";
import TaskList from "./task-list";
import { useTasks } from "@/components/providers/tasks-provider";

export default function SearchTaskList({query}: {query: string}) {
    const {tasks} = useTasks();
    const {items} = searchTasks(tasks, query, 100);

    return(
        <div className="flex flex-col gap-5 w-full">
            <TaskList tasks={items}/>
        </div>
    );
}