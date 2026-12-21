import { Separator } from "@/components/ui/separator";
import { ReactNode } from "react";

interface Props {
    title: string;
    description?: string | null;
    icon?: ReactNode;
    children?: ReactNode;
}

export default function PageHeader({title, description, icon, children}: Props) {
    return(
        <div className="flex flex-col gap-3 items-center">
            <div className="flex flex-col gap-2 w-full">
                <div className="flex items-center gap-2 w-full">
                    <h1 className="text-4xl font-bold flex gap-2 items-center min-w-0">
                        {icon}
                        <span className="truncate">
                            {title}
                        </span>
                    </h1>
                </div>
                {description && (
                    <p className="py-0 whitespace-pre-line text-muted-foreground text-sm">
                        {description}
                    </p>
                )}
                <Separator />
            </div>
            {children}
        </div>
    );
}