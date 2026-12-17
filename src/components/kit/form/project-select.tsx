"use client";

import { useProjects } from "@/components/providers/projects-provider";
import { useState } from "react";
import { Check, ChevronDown, Hash, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils/cn";
import { MAIN_LISTS_BY_SLUG } from "@/lib/config/main-lists";

interface Props {
    modal?: boolean;
    value: string;
    onValueChange: (value: string) => void;
}

export default function ProjectSelect({modal, value, onValueChange}: Props) {
    const {projects} = useProjects();
    const [open, setOpen] = useState(false);

    const chosen = projects.find((project) => project.id === value);

    const inbox = MAIN_LISTS_BY_SLUG["inbox"]

    return(
        <Popover open={open} onOpenChange={setOpen} modal={modal}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="justify-between gap-2"
                >
                    {value === "" ? (
                        <div className="flex gap-2 items-center">
                            <inbox.icon className={inbox.colorClass}/>
                            Inbox
                        </div>
                    ) : (
                        <div className="flex gap-2 items-center">
                            <Hash style={{color: chosen?.color}}/>
                            {chosen?.name}
                        </div>
                    )}
                    <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-50 p-0">
                <Command>
                    <CommandInput
                        placeholder="Search project..."
                        className="h-9"
                    />
                    <CommandList>
                        <CommandEmpty>
                            No project found.
                        </CommandEmpty>
                        <CommandGroup>
                            <CommandItem
                                value="inbox"
                                onSelect={() => {
                                    onValueChange("");
                                    setOpen(false);
                                }}
                            >
                                <inbox.icon className={inbox.colorClass}/>
                                Inbox
                                <Check className={cn("ml-auto", value === "" ? "opacity-100" : "opacity-0")}/>
                            </CommandItem>
                            {projects.map((project) => (
                                <CommandItem
                                    key={project.id}
                                    value={project.id}
                                    onSelect={(currentValue: string) => {
                                        onValueChange(currentValue);
                                        setOpen(false);
                                    }}
                                >
                                    <Hash style={{color: project.color}}/>
                                    {project.name}
                                    <Check className={cn("ml-auto", value === project.id ? "opacity-100" : "opacity-0")}/>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}