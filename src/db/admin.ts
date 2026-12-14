import { countUsersByRole, createUser } from "./queries/users";
import { createPersonalWorkspace } from "./queries/workspaces";

export const initAdmin = async () => {
    const count = await countUsersByRole("ADMIN");
    if(!count) {
        const admin = await createUser({
            name: "Admin",
            email: process.env.ADMIN_EMAIL!,
            rawPassword: process.env.ADMIN_PASSWORD!, 
            role: "ADMIN", 
            verified: true
        });

        await createPersonalWorkspace(admin.id);

        console.log("Admin has been created");
    }
}