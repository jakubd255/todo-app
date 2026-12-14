import { index, pgTable, primaryKey, text, timestamp } from "drizzle-orm/pg-core";
import { workspaces } from "./workspaces";
import { relations } from "drizzle-orm";
import { users } from "./users";

export const WORKSPACE_MEMBER_ROLES = ["OWNER", "MEMBER"] as const;

export const workspaceMembers = pgTable("workspace_members", {
    workspaceId: text().notNull().references(() => workspaces.id, {onDelete: "cascade"}),
    userId: text().notNull(),
    role: text({enum: WORKSPACE_MEMBER_ROLES}).notNull().default("MEMBER"),
    createdAt: timestamp().notNull().defaultNow(),
}, (t) => [
    primaryKey({columns: [t.workspaceId, t.userId]}),
    index().on(t.userId)
]);

export type WorkspaceMember = typeof workspaceMembers.$inferSelect;
export type WorkspaceMemberCreate = Omit<typeof workspaceMembers.$inferInsert, "id">;

export const workspaceMembersRelations = relations(workspaceMembers, ({one}) => ({
    workspace: one(workspaces, {
        fields: [workspaceMembers.workspaceId],
        references: [workspaces.id],
    }),
    user: one(users, {
        fields: [workspaceMembers.userId],
        references: [users.id]
    })
}));