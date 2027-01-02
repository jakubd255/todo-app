"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import TaskDetails from "./task-details";
import { cn } from "@/lib/utils/cn";
import TaskDialogHeader from "./task-dialog-header";

export default function TaskDialog({id}: {id: string}) {
    const router = useRouter();

    return(
        <Dialog open onOpenChange={open => !open && router.back()}>
            <DialogContent
                aria-describedby={undefined}
                className={cn(
                    "flex flex-col gap-0 p-0 overflow-hidden sm:max-w-200 h-[80dvh]",
                    "data-[state=open]:animate-none data-[state=closed]:animate-none"
                )}
                onInteractOutside={e => {
                    if((e.target as HTMLElement).closest("[data-sonner-toaster]")) {
                        e.preventDefault();
                    }
                }}
            >
                <DialogTitle className="sr-only">
                    Task details
                </DialogTitle>
                <TaskDialogHeader id={id}/>
                <TaskDetails id={id}/>
            </DialogContent>
        </Dialog>
    );
}