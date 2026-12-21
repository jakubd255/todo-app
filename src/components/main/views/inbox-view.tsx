"use client";

import { useState } from "react";
import MainListHeader from "./main-list-header";
import ViewOptionsDropdownMenu from "./view-options-dropdown-menu";
import ProjectTaskList from "../tasks/project-task-list";

export default function InboxView() {
    const [showCompleted, setShowCompleted] = useState(false);

    return (
        <MainListHeader
            slug="inbox"
            actions={
                <ViewOptionsDropdownMenu
                    showCompleted={showCompleted}
                    onShowCompletedChange={setShowCompleted}
                />
            }
        >
            <ProjectTaskList projectId="" showCompleted={showCompleted} />
        </MainListHeader>
    );
}