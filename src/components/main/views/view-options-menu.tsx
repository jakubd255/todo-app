"use client";

import { useViewOptions } from "@/components/providers/view-options-provider";
import ViewOptionsDropdownMenu from "./view-options-dropdown-menu";

export default function ViewOptionsMenu() {
    const {viewKey, showCompleted, setShowCompleted} = useViewOptions();

    if(!viewKey || ["completed", "today", "upcoming"].includes(viewKey)) return null;

    return(
        <ViewOptionsDropdownMenu
            showCompleted={showCompleted}
            onShowCompletedChange={setShowCompleted}
        />
    );
}