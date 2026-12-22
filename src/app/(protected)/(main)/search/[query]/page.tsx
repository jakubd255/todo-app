import PageHeader from "@/components/main/views/page-header";
import SearchTaskList from "@/components/main/tasks/search-task-list";

interface Props {
    params: Promise<{query: string}>;
}

export async function generateMetadata({params}: Props) {
    const {query} = await params;
    const decoded = decodeURIComponent(query);

    return {title: decoded}
}

export default async function SearchPage({params}: Props) {
    const {query} = await params;
    const decoded = decodeURIComponent(query);

    return(
        <PageHeader title={`Results for "${decoded}"`}>
            <SearchTaskList query={decoded}/>
        </PageHeader>
    );
}