"use client";

import PageHeader from "@/components/main/views/page-header";
import { useProjects } from "@/components/providers/projects-provider";
import { formatPageTitle } from "@/lib/utils/title";
import { notFound } from "next/navigation";
import { useEffect } from "react";
import ProjectTaskList from "../tasks/project-task-list";
import ProjectIcon from "../projects/project-icon";

export default function ProjectView({id}: {id: string}) {
    const {projects} = useProjects();
    const project = projects.find((item) => item.id === id);

    useEffect(() => {
        if(!project) return;

        const title = formatPageTitle(project.name);
        document.title = title;

        const element = document.querySelector("title");
        if(!element) return;

        const observer = new MutationObserver(() => {
            if(document.title !== title) document.title = title;
        });
        observer.observe(element, {childList: true, characterData: true, subtree: true});

        return () => observer.disconnect();
    }, [project?.name]);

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