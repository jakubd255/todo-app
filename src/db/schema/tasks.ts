import { relations } from "drizzle-orm";
import { date, index, pgTable, smallint, text, timestamp } from "drizzle-orm/pg-core";
import { projects } from "./projects";
import { users } from "./users";

export const tasks = pgTable("tasks", {
    id: text().primaryKey().notNull(),
    title: text().notNull(),
    description: text(),
    priority: smallint().notNull().default(4), // 1 = the highest
    dueDate: date({mode: "string"}),
    position: text().notNull(),
    projectId: text().references(() => projects.id, {onDelete: "cascade"}),
    createdBy: text().references(() => users.id, {onDelete: "set null"}),
    completedAt: timestamp(),
    createdAt: timestamp().notNull().defaultNow(),
}, (t) => [
    index().on(t.projectId),
    index().on(t.createdBy),
    index().on(t.dueDate)
]);

export type Task = typeof tasks.$inferSelect;
export type TaskCreate = Omit<typeof tasks.$inferInsert, "id" | "createdAt">;
export type TaskUpdate = Partial<Pick<TaskCreate, "title" | "description" | "priority" | "dueDate">>;

export const tasksRelations = relations(tasks, ({one}) => ({
    project: one(projects, {
        fields: [tasks.projectId],
        references: [projects.id],
    }),
    creator: one(users, {
        fields: [tasks.createdBy],
        references: [users.id],
    })
}));