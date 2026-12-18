import { Checkbox } from "@/components/ui/checkbox";
import { Task } from "@/db/schema/tasks";

export default function TaskDoneCheckbox({task}: {task: Task}) {
    return(
        <Checkbox checked={!!task.completedAt}/>
    );
}