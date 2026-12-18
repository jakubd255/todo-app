"use client";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils/cn";
import { getDateColor, shiftDate } from "@/lib/utils/date";
import { useState } from "react";
import { Calendar as CalendarSelect } from "@/components/ui/calendar";
import { Ban, Calendar as CalendarIcon, CalendarDays, ChevronDown, Sun } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";

interface Props {
    modal?: boolean;
    value: string;
    onValueChange: (value: string) => void;
}

const parseDate = (value: string) =>
    value ? new Date(`${value}T00:00:00`) : undefined;

const formatDate = (date: Date) => format(date, "yyyy-MM-dd");

const PRESETS = [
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

    const handleSetDate = (date?: Date) => {
        onValueChange(date ? formatDate(date) : "");
        setOpen(false);
    }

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
                        {date ? date.toLocaleDateString() : "Select date"}
                    </span>
                    <ChevronDown/>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto overflow-hidden p-0 flex flex-col">
                <CalendarSelect
                    mode="single"
                    selected={date}
                    captionLayout="dropdown"
                    onSelect={handleSetDate}
                />
                <Separator/>
                <div className="flex flex-col p-2">
                    {PRESETS.map(({label, icon: Icon, getDate}) => (
                        <Button
                            key={label}
                            type="button"
                            variant="ghost"
                            className="justify-start gap-2"
                            onClick={() => handleSetDate(getDate())}
                        >
                            <Icon />
                            {label}
                        </Button>
                    ))}
                </div>
            </PopoverContent>
        </Popover>
    );
}