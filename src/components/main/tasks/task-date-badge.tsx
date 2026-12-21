import { Badge } from "@/components/ui/badge";
import { Task } from "@/db/schema/tasks";
import { cn } from "@/lib/utils/cn";
import { getDateColor, getDateLabel } from "@/lib/utils/date";
import { Calendar } from "lucide-react";

export default function TaskDateBadge({task}: {task: Task}) {
    if(!task.dueDate) return null;

    const date = new Date(task.dueDate);

    return(
        <Badge
            variant="outline"
            className={cn(
                "inline-flex items-center gap-1 px-1.5 py-0.5 text-xs font-medium",
                !task.completedAt && getDateColor(date, {variant: "badge"})
            )}
        >
            <Calendar className="size-3"/>
            {getDateLabel(date)}
        </Badge>
    );
}