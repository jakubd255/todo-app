import { Flag } from "lucide-react";
import { TASK_PRIORITIES_BY_VALUE, TaskPriority } from "@/lib/config/priorities";
import { cn } from "@/lib/utils/cn";
import { Badge } from "@/components/ui/badge";

interface TaskPriorityBadgeProps {
    priority: number;
    showLow?: boolean;
    completed?: boolean;
    className?: string;
}

export default function TaskPriorityBadge({priority, showLow = false, completed = false, className}: TaskPriorityBadgeProps) {
    if(priority === 4 && !showLow) return null;

    const config = TASK_PRIORITIES_BY_VALUE[priority as TaskPriority];

    return(
        <Badge
            variant="outline"
            className={cn(
                "inline-flex items-center gap-1 px-1.5 py-0.5 text-xs font-medium",
                !completed && config.badgeClass,
                className
            )}
        >
            <Flag className={cn("size-3", !completed && [config.colorClass, config.fillClass])}/>
            {config.label}
        </Badge>
    );
}