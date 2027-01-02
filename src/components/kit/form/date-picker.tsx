"use client";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils/cn";
import { getDateColor, getDateLabel, parseDate, toDateString } from "@/lib/utils/date";
import { useState } from "react";
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import DatePickerContent from "./date-picker-content";

interface Props {
    modal?: boolean;
    value: string;
    onValueChange: (value: string) => void;
    disabled?: boolean;
}

export default function DatePicker({modal, value, onValueChange, disabled}: Props) {
    const [open, setOpen] = useState(false);
    const date = parseDate(value);

    const handleSetDate = (nextDate?: Date) => {
        onValueChange(nextDate ? toDateString(nextDate) : "");
        setOpen(false);
    }

    return(
        <Popover open={open} onOpenChange={setOpen} modal={modal}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    id="date"
                    className="justify-between font-normal disabled:pointer-events-auto disabled:cursor-not-allowed"
                    disabled={disabled}
                >
                    <span className={cn("flex gap-2 items-center", getDateColor(date, {variant: "text"}))}>
                        <CalendarIcon/> 
                        {date ? getDateLabel(date) : "Select date"}
                    </span>
                    <ChevronDown className="size-4 opacity-50"/>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto overflow-hidden p-0 flex flex-col">
                <DatePickerContent selected={date} onSelect={handleSetDate}/>
            </PopoverContent>
        </Popover>
    );
}