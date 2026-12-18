import { isBefore, isToday } from "date-fns"

interface DateColors {
    overdue: string;
    today: string;
    upcoming: string;
}

const textColors: DateColors = {
    overdue: "text-destructive",
    today: "text-green-400",
    upcoming: "text-muted-foreground"
}

const badgeColors: DateColors = {
    overdue: "bg-destructive/10 text-destructive border-destructive/20",
    today: "bg-green-500/10 text-green-400 border-green-500/20",
    upcoming: "bg-muted text-muted-foreground border-border",
}

export const getDateColor = (
    date: Date | undefined,
    options: {variant?: "text" | "badge"; colors?: Partial<DateColors>} = {}
) => {
    const {variant = "text", colors = {}} = options;
    const baseColors = variant === "badge" ? badgeColors : textColors;
    const mergedColors: DateColors = { ...baseColors, ...colors };

    if (!date) return "";
    if (isToday(date)) return mergedColors.today;
    if (isBefore(date, new Date())) return mergedColors.overdue;
    return mergedColors.upcoming;
}

export const shiftDate = (days: number, baseDate?: Date) => {
    const date = baseDate ? new Date(baseDate) : new Date();
    date.setDate(date.getDate()+days);
    return date;
}