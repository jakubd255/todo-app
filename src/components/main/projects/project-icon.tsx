import { MAIN_LISTS_BY_SLUG } from "@/lib/config/main-lists";
import { cn } from "@/lib/utils/cn";
import { Hash } from "lucide-react";

interface Props {
    project: {color: string} | null;
    className?: string;
}

export default function ProjectIcon({project, className}: Props) {
    if(!project) {
        const inbox = MAIN_LISTS_BY_SLUG.inbox;
        return <inbox.icon className={cn(inbox.colorClass, className)}/>;
    }

    return(
        <Hash
            className={className} 
            style={{color: project.color}}
        />
    );
}