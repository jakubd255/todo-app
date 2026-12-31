"use client";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";

interface Props {
    label: string;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
}

export default function SwitchMenuItem({label, checked, onCheckedChange}: Props) {
    return(
        <DropdownMenuItem
            onSelect={e => {
                e.preventDefault();
                onCheckedChange(!checked);
            }}
        >
            {label}
            <Switch
                checked={checked}
                tabIndex={-1}
                className="ml-auto pointer-events-none"
                aria-hidden
            />
        </DropdownMenuItem>
    );
}