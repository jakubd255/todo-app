# ToDoApp
A Todoist-style task organizer built with NextJS. Organize tasks in an Inbox, smart lists and projects.

## Features

### Tasks
- Inbox for tasks outside of any project
- Smart lists: Today (with overdue), Upcoming and Completed
- Projects with colors and descriptions, created in the active workspace
- Tasks with title, description, priority (1-4) and due date
- Move a task to another project
- Quick change of a task's date, priority and project
- Duplicate tasks and projects
- Mark tasks as done, with an Undo toast
- Show or hide completed tasks in project and Inbox lists, shown separately from open tasks
- Reordering of projects and tasks (move up / move down, tasks in manual sort only)
- Sorting tasks manually or by due date, priority, creation date or name
- Select multiple tasks and change their date, priority or delete them in bulk
- Task page opened in a dialog with its own URL
- Task badges for priority, due date and project
- Relative due dates (Yesterday, Today, Tomorrow) with color coding
- Export a task list to JSON
- Search with a command dialog
- Optimistic updates with rollback on error

### Workspaces and permissions
- A personal workspace is created for every user on sign-up
- Currently every user has only their personal workspace. Creating more workspaces, switching between them and inviting members are not available yet
- The data model and permission system already support multiple workspaces, so they can be added later without reworking the schema
- Workspace roles: `OWNER` and `MEMBER`
- Permissions are defined in a single role map and checked on the server
  - `OWNER` can manage everything in the workspace
  - `MEMBER` can create projects and tasks, and edit or delete their own projects
- Inbox tasks are private to their author

### Accounts and administration
- Login and registration
- OAuth2 with GitHub and Google
- Email verification (verification code in console.log)
- Account management: profile, email, password, connected accounts and sessions
- Profile image upload (local disk or Vercel Blob)
- Admin dashboard with URL-state pagination, sorting and search params (deep linking)
- Global roles (`USER`, `MODERATOR`, `ADMIN`) with fine-grained permissions
- Audit logs

## Tech Stack
- NextJS
- TypeScript
- Tailwind CSS
- Shadcn UI
- Drizzle ORM
- PostgreSQL
- Lucia Auth
- Arctic
- Zod
- Fractional Indexing