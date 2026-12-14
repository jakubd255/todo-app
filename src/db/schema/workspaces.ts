import { relations } from "drizzle-orm";
import { boolean, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { workspaceMembers } from "./workspace-members";

export const workspaces = pgTable("workspaces", {
    id: text().primaryKey().notNull(),
    name: text().notNull(),
    isPersonal: boolean().notNull().default(false),
    createdAt: timestamp().notNull().defaultNow(),
});

export type Workspace = typeof workspaces.$inferSelect;
export type WorkspaceCreate = Omit<typeof workspaces.$inferInsert, "id">;
export type WorkspaceUpdate = Partial<Omit<WorkspaceCreate, "id" | "createdAt">>;

export interface WorkspaceExtended {
  id: string;
  name: string;
  isPersonal: boolean;
  role: "OWNER" | "MEMBER";
}

export const workspacesRelations = relations(workspaces, ({many}) => ({
    members: many(workspaceMembers),
}));