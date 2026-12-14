import * as users from "./users";
import * as sessions from "./sessions";
import * as tokens from "./tokens";
import * as accounts from "./accounts";
import * as auditLogs from "./audit-logs";
import * as workspaces from "./workspaces";
import * as workspaceMemberss from "./workspace-members";

export {users} from "./users";
export {sessions} from "./sessions";
export {tokens} from "./tokens";
export {accounts} from "./accounts";
export {auditLogs} from "./audit-logs";
export {workspaces} from "./workspaces"
export {workspaceMembers} from "./workspace-members";

const schema = {
    ...users,
    ...sessions,
    ...tokens,
    ...accounts,
    ...auditLogs,
    ...workspaces,
    ...workspaceMemberss
}

export default schema;