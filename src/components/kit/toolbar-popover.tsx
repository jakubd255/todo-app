import { LucideIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils/cn";

type ToolbarPopoverProps = React.ComponentProps<typeof Popover> & {
    icon: LucideIcon;
    label: string;
    className?: string;
    disabled?: boolean;
}

export default function ToolbarPopover({icon: Icon, label, className, children, disabled, ...props}: ToolbarPopoverProps) {
    return(
        <Popover {...props}>
            <PopoverTrigger asChild>
                <Button variant="ghost" disabled={disabled}>
                    <Icon/>
                    {label}
                </Button>
            </PopoverTrigger>
            <PopoverContent sideOffset={8} className={cn("p-0 w-auto", className)}>
                {children}
            </PopoverContent>
        </Popover>
    );
}