import TaskDetails from "@/components/main/tasks/task-details";

interface Props {
    params: Promise<{id: string}>;
}

export default async function TaskPage({params}: Props) {
    const {id} = await params;

    return(
        <div className="flex flex-col w-full max-w-200 h-[80dvh] mx-auto my-6 overflow-hidden rounded-xl border">
            <TaskDetails id={id}/>
        </div>
    );
}