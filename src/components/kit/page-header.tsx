import { ReactNode } from "react";

interface Props {
    title: string;
    icon?: ReactNode;
    children?: ReactNode;
}

export default function PageHeader({title, icon, children}: Props) {
    return (
        <div className="flex flex-col gap-3 items-center">
            <h1 className="text-4xl font-bold flex gap-2 items-center">
                {icon}
                {title}
            </h1>
            {children}
        </div>
    );
}