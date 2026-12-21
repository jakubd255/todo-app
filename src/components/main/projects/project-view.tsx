"use client";

import PageHeader from "@/components/kit/page-header";
import { useProjects } from "@/components/providers/projects-provider";
import { formatPageTitle } from "@/lib/utils/title";
import { Hash } from "lucide-react";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";
import ProjectTaskList from "../tasks/project-task-list";
import ViewOptionsDropdownMenu from "../views/view-options-dropdown-menu";

export default function ProjectView({id}: {id: string}) {
    const [showCompleted, setShowCompleted] = useState(false);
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
            icon={(
                <Hash
                    className="size-8"
                    style={{color: project.color}}
                />
            )}
            actions={(
                <ViewOptionsDropdownMenu
                    showCompleted={showCompleted}
                    onShowCompletedChange={setShowCompleted}
                />
            )}
        >
            <ProjectTaskList
                projectId={project.id}
                showCompleted={showCompleted}
            />
        </PageHeader>
    );
}