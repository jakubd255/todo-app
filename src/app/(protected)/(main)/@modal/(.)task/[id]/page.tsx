import TaskDialog from "@/components/main/tasks/task-dialog";

interface Props {
    params: Promise<{id: string}>;
}

export default async function TaskDialogPage({params}: Props) {
    const {id} = await params;

    return(<TaskDialog id={id}/>);
}