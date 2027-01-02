"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils/cn";
import { getDateColor, shiftDate } from "@/lib/utils/date";
import { Ban, Calendar as CalendarIcon, CalendarDays, Sun } from "lucide-react";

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

interface Props {
    selected?: Date;
    onSelect: (date?: Date) => void;
}

export default function DatePickerContent({selected, onSelect}: Props) {
    return(
        <>
            <Calendar
                mode="single"
                selected={selected}
                captionLayout="dropdown-months"
                className="bg-transparent"
                weekStartsOn={1}
                onSelect={onSelect}
                disabled={{before: new Date()}}
            />
            <Separator/>
            <div className="flex flex-col p-2">
                {DATE_PRESETS.map(({label, icon: Icon, getDate}) => {
                    const date = getDate();
                    const color = getDateColor(date, {variant: "text"});

                    return(
                        <Button
                            key={label}
                            type="button"
                            variant="ghost"
                            className={cn("justify-start gap-2", color)}
                            onClick={() => onSelect(date)}
                        >
                            <Icon className={color}/>
                            <span className={color}>
                                {label}
                            </span>
                        </Button>
                    );
                })}
            </div>
        </>
    );
}