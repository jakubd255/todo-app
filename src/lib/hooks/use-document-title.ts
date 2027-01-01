"use client";

import { useEffect } from "react";
import { formatPageTitle } from "../utils/title";

const stack: {title: string}[] = [];

const applyTitle = () => {
    const top = stack.at(-1);
    if(top && document.title !== top.title) document.title = top.title;
}

export default function useDocumentTitle(title?: string) {
    useEffect(() => {
        if(!title) return;

        const entry = {title: formatPageTitle(title)};
        const previous = document.title;
        stack.push(entry);
        applyTitle();

        const observer = new MutationObserver(applyTitle);
        observer.observe(document.head, {childList: true, characterData: true, subtree: true});

        return () => {
            observer.disconnect();
            stack.splice(stack.indexOf(entry), 1);

            if(!stack.length && document.title === entry.title) document.title = previous;
            else applyTitle();
        }
    }, [title]);
}