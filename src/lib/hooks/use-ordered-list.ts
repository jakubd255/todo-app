import { useState } from "react";
import { moveItem, Positioned } from "../utils/position";

type MoveAction = (id: string, position: string) => Promise<{success: boolean}>;

export default function useOrderedList<T extends Positioned>(initial: T[], persistMove: MoveAction) {
    const [items, setItems] = useState(initial);

    const add = (item: T) => {
        setItems(prev => [...prev, item]);
    }

    const update = (id: string, patch: Partial<T>) => {
        setItems(prev => prev.map(i => (i.id === id ? {...i, ...patch} : i)));
    }

    const remove = (id: string) => {
        setItems(prev => prev.filter(i => i.id !== id));
    }

    const move = async (id: string, toIndex: number) => {
        const result = moveItem(items, id, toIndex);
        if(!result) return;

        const snapshot = items;
        setItems(result.items);

        const response = await persistMove(id, result.position);
        if(!response.success) setItems(snapshot);
    }

    const moveUp = (id: string) => {
        const i = items.findIndex(item => item.id === id);
        if(i > 0) move(id, i - 1);
    }

    const moveDown = (id: string) => {
        const i = items.findIndex(item => item.id === id);
        if(i !== -1 && i < items.length - 1) move(id, i + 1);
    }

    return {items, add, update, remove, move, moveUp, moveDown}
}