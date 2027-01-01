"use client";

import PageHeader from "@/components/main/views/page-header";
import { useProjects } from "@/components/providers/projects-provider";
import { notFound } from "next/navigation";
import ProjectTaskList from "../tasks/project-task-list";
import ProjectIcon from "../projects/project-icon";
import useDocumentTitle from "@/lib/hooks/use-document-title";

export default function ProjectView({id}: {id: string}) {
    const {projects} = useProjects();
    const project = projects.find((item) => item.id === id);
    useDocumentTitle(project?.name);
    
    if(!project) notFound();

    return(
        <PageHeader 
            title={project.name}
            description={project.description}
            icon={<ProjectIcon project={project} className="size-8"/>}
        >
            <ProjectTaskList projectId={project.id}/>
        </PageHeader>
    );
}