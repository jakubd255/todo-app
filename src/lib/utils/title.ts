export const APP_TITLE = "ToDoApp";
export const TITLE_TEMPLATE = `%s | ${APP_TITLE}`;

export const formatPageTitle = (title?: string) => {
    if(!title) return APP_TITLE;
    return TITLE_TEMPLATE.replace("%s", title);
}