"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import TaskDetails from "./task-details";
import { cn } from "@/lib/utils/cn";

export default function TaskDialog({id}: {id: string}) {
    const router = useRouter();

    return(
        <Dialog open onOpenChange={open => !open && router.back()}>
            <DialogTitle className="sr-only">
                Task details
            </DialogTitle>
            <DialogContent
                aria-describedby={undefined}
                className={cn(
                    "sm:max-w-200 h-[80dvh] content-start overflow-y-auto",
                    "data-[state=open]:animate-none data-[state=closed]:animate-none"
                )}
                onInteractOutside={e => {
                    if((e.target as HTMLElement).closest("[data-sonner-toaster]")) {
                        e.preventDefault();
                    }
                }}
            >
                <TaskDetails id={id}/>
            </DialogContent>
        </Dialog>
    );
}