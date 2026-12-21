import z from "zod";
import { isValidPosition } from "../utils/position";

const emptyToNull = (value: string) => value || null;
const description = z.string().trim().max(5000).transform(emptyToNull);

export const addProjectSchema = z.object({
    name: z.string().min(2).max(32),
    color: z.string(),
    description,
    position: z.string().refine(isValidPosition)
});

export const updateProjectSchema = z.object({
    id: z.string().min(10),
    name: z.string().min(2).max(32),
    description,
    color: z.string()
});