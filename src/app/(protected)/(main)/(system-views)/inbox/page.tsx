import InboxView from "@/components/main/views/inbox-view";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Inbox"
}

export default function InboxPage() {
    return(<InboxView/>);
}