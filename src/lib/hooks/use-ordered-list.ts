import { useCallback, useRef, useState } from "react";
import { moveItem, Positioned } from "../utils/position";

type MoveAction = (id: string, position: string) => Promise<{success: boolean}>;

export default function useOrderedList<T extends Positioned>(initial: T[], persistMove: MoveAction) {
    const [items, setItems] = useState(initial);
    const ref = useRef(items);

    const commit = useCallback((next: T[]) => {
        ref.current = next;
        setItems(next);
    }, []);

    const add = useCallback((item: T) => {
        commit([...ref.current, item]);
    }, [commit]);

    const update = useCallback((id: string, patch: Partial<T>) => {
        commit(ref.current.map(i => (i.id === id ? {...i, ...patch} : i)));
    }, [commit]);

    const remove = useCallback((id: string) => {
        commit(ref.current.filter(i => i.id !== id));
    }, [commit]);

    const move = useCallback(async (id: string, toIndex: number) => {
        const result = moveItem(ref.current, id, toIndex);
        if(!result) return;

        const snapshot = ref.current;
        commit(result.items);

        const response = await persistMove(id, result.position);
        if(!response.success) commit(snapshot);
    }, [commit, persistMove]);

    const moveUp = useCallback((id: string) => {
        const i = ref.current.findIndex(item => item.id === id);
        if(i > 0) move(id, i - 1);
    }, [move]);

    const moveDown = useCallback((id: string) => {
        const i = ref.current.findIndex(item => item.id === id);
        if(i !== -1 && i < ref.current.length - 1) move(id, i + 1);
    }, [move]);

    return {items, add, update, remove, move, moveUp, moveDown}
}