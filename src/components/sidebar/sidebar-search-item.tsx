import Link from "next/link";
import { CommandItem } from "../ui/command"
import { ReactNode } from "react";

interface Props {
    label: ReactNode | string;
    icon: ReactNode;
    onSelect: () => void;
    badge?: ReactNode;
    href?: string;
    value?: string;
    forceMount?: boolean;
}

export default function SidebarSearchItem({label, icon, onSelect, badge, href, value, forceMount}: Props) {
    const content = (
        <>
            {icon}
            <span className="truncate">
                {label}
            </span>
            {badge && (
                <div className="ml-auto">
                    {badge}
                </div>
            )}
        </>
    );

    const className = "cursor-pointer";

    const mainProps = {value, onSelect, className, forceMount};

    if(href) return(
        <CommandItem {...mainProps} asChild>
            <Link href={href}>
                {content}
            </Link>
        </CommandItem>
    );

    return(
        <CommandItem {...mainProps}>
            {content}
        </CommandItem>
    );
}