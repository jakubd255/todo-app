import UpcomingTaskList from "@/components/main/tasks/upcoming-task-list";
import MainListHeader from "@/components/main/views/main-list-header";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Upcoming"
}

export default function UpcomingPage() {
    return(
        <MainListHeader slug="upcoming">
            <UpcomingTaskList/>
        </MainListHeader>
    );
}