import "server-only";
import { getWorkspacesByUserId } from "@/db/queries/workspaces";
import { cookies } from "next/headers";
import { cache } from "react";

const ACTIVE_WORKSPACE_COOKIE = "active_workspace";

export const getActiveWorkspace = cache(async (userId: string) => {
    const workspaces = await getWorkspacesByUserId(userId);
    const id = (await cookies()).get(ACTIVE_WORKSPACE_COOKIE)?.value;

    const active = workspaces.find((w) => w.id === id) ?? workspaces[0];
    if (!active) throw new Error("User has no workspace");

    return {workspaces, active};
});