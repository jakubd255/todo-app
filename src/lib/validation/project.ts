import z from "zod";
import { isValidPosition } from "../utils/position";

export const addProjectSchema = z.object({
    name: z.string().min(2).max(32),
    color: z.string(),
    position: z.string().refine(isValidPosition)
});

export const updateProjectSchema = z.object({
    id: z.string().min(10),
    name: z.string().min(2).max(32),
    color: z.string()
});