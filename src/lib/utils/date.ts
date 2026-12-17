import { isBefore, isToday } from "date-fns"

interface DateColors {
    overdue: string;
    today: string;
    upcoming: string;
}

const defaultColors: DateColors = {
    overdue: "text-destructive",
    today: "text-green-400",
    upcoming: "text-muted-foreground"
}

export const getDateColor = (date: Date | undefined, colors: Partial<DateColors> = {}) => {
    const mergedColors: DateColors = {...defaultColors, ...colors};

    if(!date)
        return "";
    else if(isToday(date))
        return mergedColors.today;
    else if(isBefore(date, new Date()))
        return mergedColors.overdue;
    else
        return mergedColors.upcoming;
}

export const shiftDate = (days: number, baseDate?: Date) => {
    const date = baseDate ? new Date(baseDate) : new Date();
    date.setDate(date.getDate()+days);
    return date;
}