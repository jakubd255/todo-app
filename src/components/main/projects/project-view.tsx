"use client";

import PageHeader from "@/components/kit/page-header";
import { useProjects } from "@/components/providers/projects-provider";
import { formatPageTitle } from "@/lib/utils/title";
import { Hash } from "lucide-react";
import { notFound } from "next/navigation";
import { useEffect } from "react";
import ProjectTaskList from "../tasks/project-task-list";

export default function ProjectView({id}: {id: string}) {
    const {projects} = useProjects();
    const project = projects.find((item) => item.id === id);

    if(!project) notFound();

    useEffect(() => {
        document.title = formatPageTitle(project.name);
    }, [project]);

    return(
        <PageHeader 
            title={project.name}
            icon={<Hash className="size-8" style={{color: project.color}}/>}
        >
            <ProjectTaskList projectId={project.id}/>
        </PageHeader>
    );
}