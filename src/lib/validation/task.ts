import z from "zod";
import { isValidPosition } from "../utils/position";

const emptyToNull = (value: string) => value || null;

const title = z.string().trim().min(1, "Title is required").max(200);
const description = z.string().trim().max(5000).transform(emptyToNull);
const priority = z.coerce.number().int().min(1).max(4).default(4);

const dueDate = z.string()
    .refine(value => {
        if(!value) return true;
        if(!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        const date = new Date(value);
        return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
    }, "Invalid date")
    .transform(emptyToNull);

export const addTaskSchema = z.object({
    id: z.string().min(10),
    title,
    description,
    priority,
    dueDate,
    position: z.string().refine(isValidPosition),
    projectId: z.string().transform(emptyToNull)
});

export const updateTaskSchema = z.object({
    id: z.string().min(10),
    title,
    description,
    priority,
    dueDate,
    projectId: z.string().transform(emptyToNull)
});

export const patchTaskSchema = z.object({
    id: z.string().min(10),
    priority: z.number().int().min(1).max(4).optional(),
    dueDate: dueDate.nullable().optional(),
    projectId: z.string().min(1).nullable().optional()
});

export type PatchTask = z.input<typeof patchTaskSchema>;