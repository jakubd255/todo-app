import { undoToast } from "./toast";

type Result = Promise<{success: boolean}>;
type SetPosition = (id: string, position: string, expected?: string) => boolean;

interface Move {
    id: string;
    from: string;
    to: string;
    action: (id: string, position: string) => Result;
    setPosition: SetPosition;
}

let pending = 0;

const warn = (e: BeforeUnloadEvent) => e.preventDefault();

const stopTracking = () => {
    if(--pending === 0) window.removeEventListener("beforeunload", warn);
}

export const track = <T>(request: Promise<T>) => {
    if(pending++ === 0) window.addEventListener("beforeunload", warn);
    return request.finally(stopTracking);
}

export const isSuccess = (request: Result) =>
    track(request).then(result => result.success, () => false);

export const optimistic = async (apply: () => void, request: () => Result, rollback: () => void) => {
    apply();
    const ok = await isSuccess(request());
    if(!ok) rollback();
    return ok;
}

const saveMove = async ({id, from, to, action, setPosition}: Move) => {
    if(!await isSuccess(action(id, to))) setPosition(id, from, to);
}

const undoMove = (move: Move) => {
    const {id, from, to, setPosition} = move;
    if(setPosition(id, from, to)) saveMove({...move, from: to, to: from});
}

export const trackMove = (message: string, description: string, move: Move) => {
    saveMove(move);
    undoToast(message, {
        id: `moved-${move.id}`,
        description,
        onUndo: () => undoMove(move)
    });
}