"use client";

import { useViewOptions } from "@/components/providers/view-options-provider";
import { DropdownMenuCheckboxItem, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger } from "@/components/ui/dropdown-menu";
import { TASK_PRIORITIES } from "@/lib/config/priorities";
import { Flag } from "lucide-react";

export default function PriorityFilterSubmenu() {
    const {priorities, setOption} = useViewOptions();

    const toggle = (priority: number, checked: boolean) => {
        setOption("priorities", checked ? [...priorities, priority].sort() : priorities.filter(p => p !== priority));
    }

    return(
        <DropdownMenuSub>
            <DropdownMenuSubTrigger>
                <span className="flex-1">Priority</span>
                <span className="pl-4 text-muted-foreground">
                    {priorities.length ? priorities.map(p => `P${p}`).join(", ") : "All"}
                </span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
                {TASK_PRIORITIES.map(({value, colorClass}) => (
                    <DropdownMenuCheckboxItem
                        key={value}
                        checked={priorities.includes(value)}
                        onCheckedChange={checked => toggle(value, checked)}
                        onSelect={e => e.preventDefault()}
                    >
                        <Flag className={colorClass}/>
                        Priority {value}
                    </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuSubContent>
        </DropdownMenuSub>
    );
}