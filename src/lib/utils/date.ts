import { differenceInCalendarDays, isAfter, isBefore, isToday, isTomorrow, isYesterday, startOfDay } from "date-fns"

const pad = (n: number, len = 2) => String(n).padStart(len, "0");

const toDate = (date: string | Date) =>
    typeof date === "string" ? new Date(date) : date;

export const parseDate = (value: string) =>
    value ? new Date(`${value}T00:00:00`) : undefined;

export const toDateString = (date: Date) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const formatDate = (date: string | Date) =>
    toDate(date).toLocaleDateString();

export const formatDateTime = (date: string | Date) => {
    const d = toDate(date);
    return (
        `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ` +
        `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.` +
        `${pad(d.getMilliseconds(), 3)}`
    );
};

export const formatDateTimeShort = (date: string | Date) => {
    const d = toDate(date);
    return (
        `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ` +
        `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
    );
};

export const shiftDate = (days: number, baseDate?: Date) => {
    const date = baseDate ? new Date(baseDate) : new Date();
    date.setDate(date.getDate() + days);
    return date;
};

export const addDays = (date: string, days: number) => {
    const [year, month, day] = date.split("-").map(Number);
    return toDateString(new Date(year, month - 1, day + days));
}

interface DateColors {
    overdue: string;
    today: string;
    tomorrow: string;
    nextWeek: string;
    upcoming: string;
}

const textColors: DateColors = {
    overdue: "text-destructive",
    today: "text-green-400",
    tomorrow: "text-amber-400",
    nextWeek: "text-violet-400",
    upcoming: "text-muted-foreground"
}

const badgeColors: DateColors = {
    overdue: "bg-destructive/10 text-destructive border-destructive/20",
    today: "bg-green-500/10 text-green-400 border-green-500/20",
    tomorrow: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    nextWeek: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    upcoming: "bg-muted text-muted-foreground border-border"
}

export const getDateColor = (
    date: Date | undefined,
    options: {variant?: "text" | "badge"; colors?: Partial<DateColors>} = {}
) => {
    const {variant = "text", colors = {}} = options;
    const baseColors = variant === "badge" ? badgeColors : textColors;
    const mergedColors: DateColors = {...baseColors, ...colors};

    if(!date) return "";

    const days = differenceInCalendarDays(date, new Date());

    if(days < 0) return mergedColors.overdue;
    if(days === 0) return mergedColors.today;
    if(days === 1) return mergedColors.tomorrow;
    if(days <= 7) return mergedColors.nextWeek;
    return mergedColors.upcoming;
}

export const getDateLabel = (date: Date) => {
    if(isYesterday(date)) return "Yesterday";
    if(isToday(date)) return "Today";
    if(isTomorrow(date)) return "Tomorrow";
    return formatDate(date);
}