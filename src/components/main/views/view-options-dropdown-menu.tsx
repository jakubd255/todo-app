"use client";

import ActionsMenu, { MenuEntry } from "@/components/kit/actions-menu";
import { Eye, EyeOff } from "lucide-react";

interface Props {
    showCompleted: boolean;
    onShowCompletedChange: (value: boolean) => void;
}

export default function ViewOptionsDropdownMenu({showCompleted, onShowCompletedChange}: Props) {
    const entries: MenuEntry[] = [{
        label: showCompleted ? "Hide completed" : "Show completed",
        icon: showCompleted ? EyeOff : Eye,
        onSelect: () => onShowCompletedChange(!showCompleted)
    }];

    return(
        <ActionsMenu entries={entries} triggerVariant="outline"/>
    );
}