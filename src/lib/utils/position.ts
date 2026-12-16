import { generateKeyBetween } from "fractional-indexing";

export const isValidPosition = (key: string) => {
    try {
        generateKeyBetween(key, null);
        return true;
    } 
    catch {
        return false;
    }
}