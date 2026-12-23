import { Task } from "@/db/schema/tasks";

const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

export const exportTasksJson = (tasks: Task[], scopeLabel = "tasks") => {
    const payload = {
        exportedAt: new Date().toISOString(),
        scope: scopeLabel,
        count: tasks.length,
        tasks
    }

    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], {type: "application/json;charset=utf-8"});
    const date = new Date().toISOString().slice(0, 10);

    downloadBlob(blob, `${scopeLabel}-${date}.json`);
}