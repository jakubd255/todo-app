import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/db/queries/projects", () => ({
    getProjectAccess: vi.fn()
}));

import { getProjectAccess } from "@/db/queries/projects";
import { getProjectPermission } from "./project-access";

const mockedAccess = vi.mocked(getProjectAccess);
const project = {id: "p1", createdBy: "author"};

describe("getProjectPermission", () => {
    beforeEach(() => {
        mockedAccess.mockReset();
    });

    it("returns null when the project does not exist or the user is not a member", async () => {
        mockedAccess.mockResolvedValue(null);
        expect(await getProjectPermission("author", "p1", "project:update")).toBeNull();
    });

    it("returns the project when the author is a MEMBER", async () => {
        mockedAccess.mockResolvedValue({role: "MEMBER", project} as never);
        expect(await getProjectPermission("author", "p1", "project:delete")).toBe(project);
    });

    it("returns null when a MEMBER acts on someone else's project", async () => {
        mockedAccess.mockResolvedValue({role: "MEMBER", project} as never);
        expect(await getProjectPermission("someone-else", "p1", "project:delete")).toBeNull();
    });

    it("returns the project when an OWNER acts on someone else's project", async () => {
        mockedAccess.mockResolvedValue({role: "OWNER", project} as never);
        expect(await getProjectPermission("owner", "p1", "project:update")).toBe(project);
    });
});