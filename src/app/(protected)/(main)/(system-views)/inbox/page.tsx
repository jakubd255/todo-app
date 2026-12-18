import ProjectTaskList from "@/components/main/tasks/project-task-list";
import MainListHeader from "@/components/main/views/main-list-header";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Inbox"
}

export default function InboxPage() {
    return(
        <MainListHeader slug="inbox">
            <ProjectTaskList projectId=""/>
        </MainListHeader>
    );
}