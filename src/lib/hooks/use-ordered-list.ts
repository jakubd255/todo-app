import { useCallback, useRef, useState } from "react";
import { comparePosition, moveItem, Positioned } from "../utils/position";

//type MoveAction = (id: string, position: string) => Promise<{success: boolean}>;

const defaultGroup = () => "";

export default function useOrderedList<T extends Positioned>(
    initial: T[],
    groupKey: (item: T) => string = defaultGroup
) {
    const [items, setItems] = useState(() => [...initial].sort(comparePosition));
    const ref = useRef(items);

    const commit = useCallback((next: T[]) => {
        const sorted = [...next].sort(comparePosition);
        ref.current = sorted;
        setItems(sorted);
    }, []);

    const add = useCallback((item: T) => {
        commit([...ref.current, item]);
    }, [commit]);

    const addMany = useCallback((newItems: T[]) => {
        commit([...ref.current, ...newItems]);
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

    const setPosition = useCallback((id: string, position: string, expected?: string) => {
        const item = ref.current.find(i => i.id === id);
        if(!item || (expected !== undefined && item.position !== expected)) return false;

        update(id, {position} as Partial<T>);
        return true;
    }, [update]);

    const move = useCallback((id: string, toIndex: number) => {
        const result = moveItem(siblingsOf(id), id, toIndex);
        if(!result) return null;

        setPosition(id, result.position);
        return result.position;
    }, [siblingsOf, setPosition]);

    const step = useCallback((id: string, direction: 1 | -1, isVisible: (item: T) => boolean = () => true) => {
        const siblings = siblingsOf(id);
        const from = siblings.findIndex(item => item.id === id);
        if(from === -1) return null;

        let to = from + direction;
        while(siblings[to] && !isVisible(siblings[to])) to += direction;
        if(!siblings[to]) return null;

        return move(id, to);
    }, [siblingsOf, move]);

    const moveUp = useCallback((id: string, isVisible?: (item: T) => boolean) => step(id, -1, isVisible), [step]);

    const moveDown = useCallback((id: string, isVisible?: (item: T) => boolean) => step(id, 1, isVisible), [step]);

    return {items, add, addMany, update, remove, removeWhere, setPosition, move, moveUp, moveDown}
}