import { TASK_PRIORITIES } from "@/lib/config/priorities";
import { cn } from "@/lib/utils/cn";
import { Flag } from "lucide-react";
import SelectInput, { SelectInputProps } from "./select-input";

const options = TASK_PRIORITIES.map((priority) => ({
    value: String(priority.value),
    label: (
        <div className="flex items-center gap-2">
            <Flag
                className={cn(
                    "size-4",
                    priority.colorClass,
                    priority.fillClass
                )}
            />
            {priority.label}
        </div>
    ),
}));

export type PrioritySelectProps = Omit<SelectInputProps, "options" | "emptyLabel" | "groupLabel" | "selectFirst">;

export default function PrioritySelect({
    placeholder = "Select priority",
    className = "w-full",
    ...props
}: PrioritySelectProps) {
    return (
        <SelectInput
            options={options}
            placeholder={placeholder}
            className={className}
            {...props}
        />
    );
}