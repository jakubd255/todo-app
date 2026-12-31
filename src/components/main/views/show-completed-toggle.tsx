"use client";

import SwitchMenuItem from "@/components/kit/switch-menu-item";
import { useViewOptions } from "@/components/providers/view-options-provider";

export default function ShowCompletedToggle() {
    const {showCompleted, setOption} = useViewOptions();

    return(
        <SwitchMenuItem
            label="Completed tasks"
            checked={showCompleted}
            onCheckedChange={checked => setOption("showCompleted", checked)}
        />
    );
}