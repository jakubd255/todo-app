import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { users } from "./users";
import { relations } from "drizzle-orm";
import { workspaces } from "./workspaces";
import { tasks } from "./tasks";

export const projects = pgTable("projects", {
    id: text().primaryKey().notNull(),
    workspaceId: text().notNull().references(() => workspaces.id, {onDelete: "cascade"}),
    name: text().notNull(),
    description: text(),
    color: text().notNull(),
    position: text().notNull(),
    createdBy: text().references(() => users.id, {onDelete: "set null"}),
    createdAt: timestamp().notNull().defaultNow(),
});

export type Project = typeof projects.$inferSelect;
export type ProjectCreate = Omit<typeof projects.$inferInsert, "id" | "createdAt">;
export type ProjectUpdate = Partial<Pick<ProjectCreate, "name" | "color" | "description">>;

export const projectsRelations = relations(projects, ({one, many}) => ({
    workspace: one(workspaces, {
        fields: [projects.workspaceId],
        references: [workspaces.id],
    }),
    creator: one(users, {
        fields: [projects.createdBy],
        references: [users.id],
    }),
    tasks: many(tasks)
}));