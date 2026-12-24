"use client";

import { useProjects } from "../providers/projects-provider";
import { useMemo } from "react";
import { searchProjects } from "@/lib/utils/search";
import { CommandGroup } from "../ui/command";
import SidebarSearchItem from "./sidebar-search-item";
import ProjectIcon from "../main/projects/project-icon";

interface Props {
    query: string;
    onNavigate: () => void;
}

export default function SidebarSearchProjects({query, onNavigate}: Props) {
    const {projects} = useProjects();
    const results = useMemo(() => searchProjects(projects, query).items, [projects, query]);

    if(!results.length) return null;

    return(
        <CommandGroup heading="Projects">
            {results.map(project => (
                <SidebarSearchItem
                    key={project.id}
                    value={`${project.name} ${project.id}`}
                    href={`/projects/${project.id}`}
                    icon={<ProjectIcon project={project}/>}
                    label={project.name}
                    onSelect={onNavigate}
                />
            ))}
        </CommandGroup>
    );
}