import { useCallback, useRef, useState } from "react";
import { comparePosition, moveItem, Positioned } from "../utils/position";

type MoveAction = (id: string, position: string) => Promise<{success: boolean}>;

const defaultGroup = () => "";

export default function useOrderedList<T extends Positioned>(
    initial: T[], 
    persistMove: MoveAction,
    groupKey: (item: T) => string = defaultGroup
) {
    const [items, setItems] = useState(() => [...initial].sort(comparePosition));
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

    const removeWhere = useCallback((predicate: (item: T) => boolean) => {
        commit(ref.current.filter(i => !predicate(i)));
    }, [commit]);

    const siblingsOf = useCallback((id: string) => {
        const item = ref.current.find(i => i.id === id);
        if(!item) return [];
        const key = groupKey(item);
        return ref.current.filter(i => groupKey(i) === key);
    }, [groupKey]);

    const move = useCallback(async (id: string, toIndex: number) => {
        const result = moveItem(ref.current, id, toIndex);
        if(!result) return;

        const snapshot = ref.current;
        commit(result.items);

        const response = await persistMove(id, result.position);
        if(!response.success) commit(snapshot);
    }, [commit, persistMove]);

    const moveUp = useCallback((id: string) => {
        const i = siblingsOf(id).findIndex(item => item.id === id);
        if(i > 0) move(id, i - 1);
    }, [siblingsOf, move]);

    const moveDown = useCallback((id: string) => {
        const siblings = siblingsOf(id);
        const i = siblings.findIndex(item => item.id === id);
        if(i !== -1 && i < siblings.length - 1) move(id, i + 1);
    }, [siblingsOf, move]);

    return {items, add, update, remove, removeWhere, move, moveUp, moveDown}
}