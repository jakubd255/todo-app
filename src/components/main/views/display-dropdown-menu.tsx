"use client";

import ActionsMenu, { MenuEntry } from "@/components/kit/actions-menu";
import { useViewOptions } from "@/components/providers/view-options-provider";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";
import ShowCompletedToggle from "./show-completed-toggle";
import { CreatedDateFilterSubmenu, DueDateFilterSubmenu, SortOptionSubmenu } from "./view-option-submenus";
import PriorityFilterSubmenu from "./priority-filter-submenu";


export default function DisplayDropdownMenu() {
    const {viewKey, projectId, activeCount, resetOptions} = useViewOptions();

    if(viewKey !== "inbox" && !projectId) return null;

    const entries: MenuEntry[] = [
        {
            key: "completed",
            render: () => <ShowCompletedToggle/>
        },
        {separator: true},
        {heading: "Sort"},
        {
            key: "sort",
            render: () => <SortOptionSubmenu/>
        },
        {separator: true},
        {heading: "Filter"},
        {
            key: "date",
            render: () => <DueDateFilterSubmenu/>
        },
        {
            key: "created",
            render: () => <CreatedDateFilterSubmenu/>
        },
        {
            key: "priority",
            render: () => <PriorityFilterSubmenu/>
        },
        {separator: true},
        {
            label: "Reset all",
            disabled: !activeCount,
            onSelect: resetOptions,
            destructive: true
        }
    ];

    return(
        <ActionsMenu
            entries={entries}
            align="end"
            bare
            trigger={(
                <Button variant="outline">
                    <SlidersHorizontal/>
                    {activeCount ? `Display: ${activeCount}` : "Display"}
                </Button>
            )}
        />
    );
}