import CompletedTaskList from "@/components/main/tasks/completedt-task-list";
import MainListHeader from "@/components/main/views/main-list-header";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Completed"
}

export default function CompletedPage() {
    return(
        <MainListHeader slug="completed">
            <CompletedTaskList/>
        </MainListHeader>
    );
}