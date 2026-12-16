import { Calendar, CalendarDays, Inbox, LucideIcon } from "lucide-react";

export type MainListSlug = "inbox" | "today" | "upcoming";

export interface MainListConfig {
    slug: MainListSlug;
    href: `/${MainListSlug}`;
    label: string;
    icon: LucideIcon;
    colorClass: string;
}

export const MAIN_LISTS: MainListConfig[] = [
    {
        slug: "inbox",
        href: "/inbox",
        label: "Inbox",
        icon: Inbox,
        colorClass: "text-[#6ee7b7]",
    },
    {
        slug: "today",
        href: "/today",
        label: "Today",
        icon: Calendar,
        colorClass: "text-[#22d3ee]",
    },
    {
        slug: "upcoming",
        href: "/upcoming",
        label: "Upcoming",
        icon: CalendarDays,
        colorClass: "text-[#f87171]",
    },
];

export const MAIN_LISTS_BY_SLUG: Record<MainListSlug, MainListConfig> = {
    inbox: MAIN_LISTS[0],
    today: MAIN_LISTS[1],
    upcoming: MAIN_LISTS[2],
}