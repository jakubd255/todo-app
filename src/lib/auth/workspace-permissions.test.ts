import { describe, expect, it } from "vitest";
import {
    canOnResource,
    hasWorkspacePermission,
    WORKSPACE_PERMISSIONS
} from "./workspace-permissions";

describe("hasWorkspacePermission", () => {
    it("gives OWNER every permission", () => {
        for(const permission of WORKSPACE_PERMISSIONS) {
            expect(hasWorkspacePermission("OWNER", permission)).toBe(true);
        }
    });

    it.each([
        ["project:create", true],
        ["project:update:own", true],
        ["project:delete:own", true],
        ["project:update", false],
        ["project:delete", false]
    ] as const)("MEMBER %s -> %s", (permission, expected) => {
        expect(hasWorkspacePermission("MEMBER", permission)).toBe(expected);
    });

    it("denies an unknown role", () => {
        expect(hasWorkspacePermission("GUEST" as never, "project:create")).toBe(false);
    });


});

describe("canOnResource", () => {
    const userId = "user1";

    const PERMISSIONS = ["project:update", "project:delete"] as const;

    it.each(PERMISSIONS)("%s: OWNER can act on someone else's resource", (permission) => {
        expect(canOnResource("OWNER", permission, {createdBy: "other"}, userId)).toBe(true);
    });

    it.each(PERMISSIONS)("%s: MEMBER can act on own resource", (permission) => {
        expect(canOnResource("MEMBER", permission, {createdBy: userId}, userId)).toBe(true);
    });

    it.each(PERMISSIONS)("%s: MEMBER cannot act on someone else's resource", (permission) => {
        expect(canOnResource("MEMBER", permission, {createdBy: "other"}, userId)).toBe(false);
    });

    it.each(PERMISSIONS)("%s: MEMBER cannot act on a resource without author", (permission) => {
        expect(canOnResource("MEMBER", permission, {createdBy: null}, userId)).toBe(false);
    });
});