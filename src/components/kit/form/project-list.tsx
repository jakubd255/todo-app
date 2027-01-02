"use client";

import { Check } from "lucide-react";
import ProjectIcon from "@/components/main/projects/project-icon";
import { useProjects } from "@/components/providers/projects-provider";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils/cn";

interface Props {
    value?: string; // "" = Inbox
    onSelect: (projectId: string) => void;
    showSelection?: boolean;
}

export default function ProjectList({value, onSelect, showSelection = true}: Props) {
    const {projects} = useProjects();

    return(
        <Command>
            <CommandInput 
                placeholder="Search project..."
                className="h-9"
                autoFocus
            />
            <CommandList>
                <CommandEmpty>
                    No project found.
                </CommandEmpty>
                <CommandGroup>
                    <CommandItem 
                        value="inbox"
                        keywords={["Inbox"]}
                        onSelect={() => onSelect("")}
                    >
                        <ProjectIcon project={null}/>
                        Inbox
                        <Check className={cn("ml-auto", value === "" ? "opacity-100" : "opacity-0")}/>
                    </CommandItem>
                    {projects.map((project) => (
                        <CommandItem
                            key={project.id}
                            value={project.id}
                            keywords={[project.name]}
                            onSelect={() => onSelect(project.id)}
                        >
                            <ProjectIcon project={project}/>
                            <span className="truncate">
                                {project.name}
                            </span>
                            {showSelection && value !== undefined && (
                                <Check className={cn("ml-auto", value === project.id ? "opacity-100" : "opacity-0")}/>
                            )}
                        </CommandItem>
                    ))}
                </CommandGroup>
            </CommandList>
        </Command>
    );
}
