import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the db module
vi.mock("./db", () => ({
  createRoadmapSubmission: vi.fn().mockResolvedValue(42),
  getRoadmapSubmission: vi.fn().mockImplementation(async (id: number) => {
    if (id === 42) {
      return {
        id: 42,
        name: "Test User",
        company: "Test Corp",
        year1Goals: { lifeGoal: "Be healthy", businessGoal: "Launch product" },
        year3Goals: { lifeGoal: "Travel more", businessGoal: "Hit $1M revenue" },
        year5Goals: { lifeGoal: "Financial freedom", businessGoal: "Scale team to 20" },
        year10Goals: { lifeGoal: "Legacy", businessGoal: "Exit for 8 figures" },
        bhagGoals: { lifeGoal: "Change the world", businessGoal: "Impact 1M lives" },
        createdAt: new Date(),
      };
    }
    return undefined;
  }),
}));

// Mock the notification module
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("roadmap.submit", () => {
  it("saves a roadmap submission and returns an id", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.roadmap.submit({
      name: "Test User",
      email: "test@example.com",
      company: "Test Corp",
      year1Goals: { lifeGoal: "Be healthy", businessGoal: "Launch product" },
      year3Goals: { lifeGoal: "Travel more", businessGoal: "Hit $1M revenue" },
      year5Goals: { lifeGoal: "Financial freedom", businessGoal: "Scale team to 20" },
      year10Goals: { lifeGoal: "Legacy", businessGoal: "Exit for 8 figures" },
      bhagGoals: { lifeGoal: "Change the world", businessGoal: "Impact 1M lives" },
    });

    expect(result).toEqual({ id: 42, success: true });
  });

  it("rejects submission without a name", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.roadmap.submit({
        name: "",
        email: "test@example.com",
        company: "Test Corp",
        year1Goals: { lifeGoal: "", businessGoal: "" },
        year3Goals: { lifeGoal: "", businessGoal: "" },
        year5Goals: { lifeGoal: "", businessGoal: "" },
        year10Goals: { lifeGoal: "", businessGoal: "" },
        bhagGoals: { lifeGoal: "", businessGoal: "" },
      })
    ).rejects.toThrow();
  });
});

describe("roadmap.get", () => {
  it("retrieves a saved roadmap by id", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.roadmap.get({ id: 42 });

    expect(result.id).toBe(42);
    expect(result.name).toBe("Test User");
    expect(result.company).toBe("Test Corp");
  });

  it("throws when submission not found", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.roadmap.get({ id: 999 })).rejects.toThrow("Submission not found");
  });
});
