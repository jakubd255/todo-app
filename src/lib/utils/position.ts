import { generateKeyBetween } from "fractional-indexing";

export interface Positioned {
    id: string;
    position: string;
}

export const isValidPosition = (key: string) => {
    try {
        generateKeyBetween(key, null);
        return true;
    } 
    catch {
        return false;
    }
}

export const positionAtEnd = (items: Positioned[]) => {
    return generateKeyBetween(items.at(-1)?.position ?? null, null);
}

export const moveItem = <T extends Positioned>(items: T[], id: string, toIndex: number) => {
    const moving = items.find(i => i.id === id);
    if(!moving) return null;

    const others = items.filter(i => i.id !== id);

    try {
        const position = generateKeyBetween(others[toIndex - 1]?.position ?? null, others[toIndex]?.position ?? null);
        return {
            position,
            items: [...others.slice(0, toIndex), {...moving, position}, ...others.slice(toIndex)]
        };
    } 
    catch {
        return null;
    }
}

export const comparePosition = (a: Positioned, b: Positioned) => {
    if(a.position !== b.position) return a.position < b.position ? -1 : 1;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

export const positionAfter = (items: Positioned[], id: string) => {
    const i = items.findIndex(item => item.id === id);
    if(i === -1) return null;

    try {
        return generateKeyBetween(items[i].position, items[i + 1]?.position ?? null);
    } 
    catch {
        return null;
    }
}