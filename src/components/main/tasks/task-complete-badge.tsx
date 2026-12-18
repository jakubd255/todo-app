import { Badge } from "@/components/ui/badge";
import { formatDateTimeShort } from "@/lib/utils/date";
import { CircleCheck } from "lucide-react";

export default function TaskCompletedBadge({completedAt}: {completedAt: Date | string}) {
    const date = new Date(completedAt);

    return(
        <Badge variant="secondary" className="gap-1">
            <CircleCheck className="size-3.5"/>
            <time dateTime={date.toISOString()} suppressHydrationWarning>
                {formatDateTimeShort(date)}
            </time>
        </Badge>
    );
}