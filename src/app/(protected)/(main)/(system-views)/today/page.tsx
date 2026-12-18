import TodayTaskList from "@/components/main/tasks/today-task-list";
import MainListHeader from "@/components/main/views/main-list-header";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Today"
}

export default function TodayPage() {
    return(
        <MainListHeader slug="today">
            <TodayTaskList/>
        </MainListHeader>
    );
}