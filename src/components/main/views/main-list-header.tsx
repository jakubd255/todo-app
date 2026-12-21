import PageHeader from "@/components/main/views/page-header";
import { MAIN_LISTS_BY_SLUG, MainListSlug } from "@/lib/config/main-lists";
import { ReactNode } from "react";

interface Props {
    slug: MainListSlug;
    children?: ReactNode;
}

export default function MainListHeader({slug, children}: Props) {
    const {label, colorClass, icon: Icon} = MAIN_LISTS_BY_SLUG[slug];

    return(
        <PageHeader
            title={label}
            icon={<Icon className={`size-8 ${colorClass}`}/>}
        >
            {children}
        </PageHeader>
    );
}