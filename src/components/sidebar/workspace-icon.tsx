import { Briefcase, User } from "lucide-react";

export const WorkspaceIcon = ({isPersonal}: {isPersonal: boolean}) => 
    isPersonal ? <User className="size-4"/> : <Briefcase className="size-4"/>;