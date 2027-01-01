import TaskDetails from "@/components/main/tasks/task-details";

interface Props {
    params: Promise<{id: string}>;
}

export default async function TaskPage({params}: Props) {
    const {id} = await params;

    return(<TaskDetails id={id}/>);
}