"use client";

import RadioSubmenu, { RadioOption } from "@/components/kit/radio-submenu";
import { CreatedFilter, DateFilter, SortOption, useViewOptions } from "@/components/providers/view-options-provider";

const SORT_OPTIONS: RadioOption<SortOption>[] = [
    {value: "manual", label: "Manual"},
    {value: "dueDate", label: "Due date"},
    {value: "createdAt", label: "Date added"},
    {value: "priority", label: "Priority"},
    {value: "title", label: "Name"}
];

const DUE_DATE_OPTIONS: RadioOption<DateFilter>[] = [
    {value: "all", label: "All"},
    {value: "today", label: "Today"},
    {value: "week", label: "This week"},
    {value: "next7", label: "Next 7 days"},
    {value: "month", label: "This month"},
    {value: "next30", label: "Next 30 days"},
    {value: "none", label: "No date"}
];

const CREATED_DATE_OPTIONS: RadioOption<CreatedFilter>[] = [
    {value: "all", label: "All"},
    {value: "today", label: "Today"},
    {value: "last7", label: "Last 7 days"},
    {value: "last30", label: "Last 30 days"}
];

export function SortOptionSubmenu() {
    const {sort, setOption} = useViewOptions();
    
    return(
        <RadioSubmenu
            label="Sort by"
            value={sort}
            options={SORT_OPTIONS}
            onValueChange={v => setOption("sort", v)}
        />
    );
}

export function DueDateFilterSubmenu() {
    const {date, setOption} = useViewOptions();

    return(
        <RadioSubmenu
            label="Due date"
            value={date}
            options={DUE_DATE_OPTIONS}
            onValueChange={v => setOption("date", v)}
        />
    );
}

export function CreatedDateFilterSubmenu() {
    const {created, setOption} = useViewOptions();

    return(
        <RadioSubmenu
            label="Created"
            value={created}
            options={CREATED_DATE_OPTIONS}
            onValueChange={v => setOption("created", v)}
        />
    );
}