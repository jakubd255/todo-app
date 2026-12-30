"use client";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils/cn";
import { getDateColor, getDateLabel, parseDate, shiftDate, toDateString } from "@/lib/utils/date";
import { useState } from "react";
import { Ban, Calendar as CalendarIcon, CalendarDays, ChevronDown, Sun } from "lucide-react";
import DatePickerContent from "./date-picker-content";

interface Props {
    modal?: boolean;
    value: string;
    onValueChange: (value: string) => void;
}

export const DATE_PRESETS = [
    {
        label: "Today", 
        icon: CalendarIcon, 
        getDate: () => new Date()
    },
    {
        label: "Tomorrow",
        icon: Sun,
        getDate: () => shiftDate(1)
    },
    {
        label: "Next week",
        icon: CalendarDays,
        getDate: () => shiftDate(7)
    },
    {
        label: "No date",
        icon: Ban,
        getDate: () => undefined
    }
];

export default function DatePicker({modal, value, onValueChange}: Props) {
    const [open, setOpen] = useState(false);
    const date = parseDate(value);

    const handleSetDate = (nextDate?: Date) => {
        onValueChange(nextDate ? toDateString(nextDate) : "");
        setOpen(false);
    }

    const today = new Date();

    return(
        <Popover open={open} onOpenChange={setOpen} modal={modal}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    id="date"
                    className="justify-between font-normal"
                >
                    <span className={cn("flex gap-2 items-center", getDateColor(date, {variant: "text"}))}>
                        <CalendarIcon/> 
                        {date ? getDateLabel(date) : "Select date"}
                    </span>
                    <ChevronDown/>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto overflow-hidden p-0 flex flex-col">
                <DatePickerContent selected={date} onSelect={handleSetDate}/>
            </PopoverContent>
        </Popover>
    );
}