import { ReactNode } from "react";
import { Separator } from "../ui/separator";

interface Props {
    title: string;
    icon?: ReactNode;
    children?: ReactNode;
}

export default function PageHeader({title, icon, children}: Props) {
    return (
        <div className="flex flex-col gap-3 items-center">
            <div className="flex flex-col w-full">
                <h1 className="text-4xl font-bold flex gap-2 items-center w-full">
                    {icon}
                    {title}
                </h1>
                <Separator/>
            </div>
            {children}
        </div>
    );
}