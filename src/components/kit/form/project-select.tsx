"use client";

import { useProjects } from "@/components/providers/projects-provider";
import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils/cn";
import ProjectIcon from "@/components/main/projects/project-icon";
import ProjectList from "./project-list";

interface Props {
    modal?: boolean;
    value: string;
    onValueChange: (value: string) => void;
}

export default function ProjectSelect({modal, value, onValueChange}: Props) {
    const {projects} = useProjects();
    const [open, setOpen] = useState(false);

    const chosen = projects.find((project) => project.id === value);

    return(
        <Popover open={open} onOpenChange={setOpen} modal={modal}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="justify-between gap-2 w-50 shrink-0"
                >
                    <span className="flex min-w-0 flex-1 items-center gap-2">
                        <ProjectIcon
                            project={chosen ?? null}
                            className="shrink-0"
                        />
                        <span className="truncate">
                            {value === "" ? "Inbox" : chosen?.name}
                        </span>
                    </span>
                    <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-75 p-0">
                <ProjectList
                    value={value}
                    onSelect={(projectId) => {
                        onValueChange(projectId);
                        setOpen(false);
                    }}
                />
            </PopoverContent>
        </Popover>
    );
}