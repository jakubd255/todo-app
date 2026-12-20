"use client";

import { MAIN_LISTS } from "@/lib/config/main-lists";
import { CommandEmpty, CommandGroup, CommandInput, CommandList } from "../ui/command";
import { CirclePlus, FolderPlus, Settings } from "lucide-react";
import { useState } from "react";
import SidebarSearchTasks from "./sidebar-search-tasks";
import SidebarSearchProjects from "./sidebar-search-projects";
import { Task } from "@/db/schema/tasks";
import SidebarSearchItem from "./sidebar-search-item";

export interface SearchActions {
    close: () => void;
    createTask: () => void;
    createProject: () => void;
    editTask: (task: Task) => void;
}

export default function SidebarSearchDialog({actions}: {actions: SearchActions}) {
    const [query, setQuery] = useState("");

    return(
        <>
            <CommandInput
                placeholder="Search or type a command..."
                value={query}
                onValueChange={setQuery}
            />
            <CommandList>
                <CommandEmpty>
                    No results found.
                </CommandEmpty>
                <CommandGroup heading="Navigation">
                    {MAIN_LISTS.map(list => (
                        <SidebarSearchItem
                            href={list.href}
                            icon={<list.icon className={list.colorClass}/>}
                            label={`Go to ${list.label}`}
                            onSelect={actions.close}
                            key={list.slug}
                        />
                    ))}
                </CommandGroup>
                <CommandGroup heading="Add">
                    <SidebarSearchItem 
                        icon={<CirclePlus/>} 
                        label="Add task" 
                        onSelect={actions.createTask}
                    />
                    <SidebarSearchItem
                        icon={<FolderPlus/>}
                        label="Add project"
                        onSelect={actions.createProject}
                    />
                </CommandGroup>
                <CommandGroup heading="Settings">
                    <SidebarSearchItem
                        href="/settings/profile"
                        icon={<Settings/>}
                        label="Settings"
                        onSelect={actions.close}
                    />
                </CommandGroup>
                <SidebarSearchTasks
                    query={query}
                    onSelectTask={actions.editTask}
                    onNavigate={actions.close}
                />
                <SidebarSearchProjects
                    query={query}
                    onNavigate={actions.close}
                />
            </CommandList>
        </>
    );
}