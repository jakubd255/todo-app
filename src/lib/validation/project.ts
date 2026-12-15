import z from "zod";

export const addProjectSchema = z.object({
    name: z.string().min(2).max(32),
    color: z.string()
});

export const updateProjectSchema = z.object({
    id: z.string().min(10),
    name: z.string().min(2).max(32),
    color: z.string()
});