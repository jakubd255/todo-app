import { toast } from "sonner";

interface UndoToastOptions {
    id?: string;
    description?: string;
    onUndo: () => void;
}

export const undoToast = (message: string, {id, description, onUndo}: UndoToastOptions) => {
    toast(message, {
        id,
        description,
        position: "bottom-left",
        closeButton: true,
        action: {label: "Undo", onClick: onUndo}
    });
}