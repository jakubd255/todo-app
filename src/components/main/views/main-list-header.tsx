import PageHeader from "@/components/kit/page-header";
import { MAIN_LISTS_BY_SLUG, MainListSlug } from "@/lib/config/main-lists";
import { ReactNode } from "react";

interface Props {
    slug: MainListSlug;
    actions?: ReactNode;
    children?: ReactNode;
}

export default function MainListHeader({slug, actions, children}: Props) {
    const {label, colorClass, icon: Icon} = MAIN_LISTS_BY_SLUG[slug];

    return(
        <PageHeader
            title={label}
            actions={actions}
            icon={<Icon className={`size-8 ${colorClass}`}/>}
        >
            {children}
        </PageHeader>
    );
}