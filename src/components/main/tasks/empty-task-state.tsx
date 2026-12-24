import { Inbox } from "lucide-react";

export default function EmptyTasksState() {
    return(
        <div className="flex flex-col items-center justify-center gap-3 mt-6 text-center">
            <div className="relative flex items-center justify-center text-muted-foreground/50">
                <Inbox className="size-12 stroke-[1.5]"/>
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 h-2 w-12 rounded-full bg-muted-foreground/15 blur-[2px]"
                />
            </div>
            <p className="text-base font-medium text-muted-foreground">
                You have nothing to do
            </p>
        </div>
    );
}