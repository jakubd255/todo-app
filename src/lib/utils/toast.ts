import { toast } from "sonner";

interface ToastOptions {
    id?: string;
    description?: string;
}

interface UndoToastOptions extends ToastOptions {
    onUndo: () => void;
}

export const infoToast = (message: string, options: ToastOptions = {}) => {
    toast(message, {
        ...options,
        position: "bottom-left",
        closeButton: true,
        action: undefined
    });
}

export const undoToast = (message: string, {onUndo, ...options}: UndoToastOptions) => {
    toast(message, {
        ...options,
        position: "bottom-left",
        closeButton: true,
        action: {label: "Undo", onClick: onUndo}
    });
}