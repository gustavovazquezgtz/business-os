import { beforeEach, describe, expect, it, vi } from "vitest";

const KEY = "bos-properties-v1";

async function loadStore() {
  vi.resetModules();
  return (await import("../properties")).usePropertiesStore;
}

describe("properties store persistence", () => {
  beforeEach(() => localStorage.clear());

  it("hydrates and finishes when nothing is saved", async () => {
    const store = await loadStore();
    expect(store.persist.hasHydrated()).toBe(true);
    expect(store.getState().apartments).toEqual([]);
  });

  it("recovers from invalid JSON in storage", async () => {
    localStorage.setItem(KEY, "{not json");
    const store = await loadStore();
    expect(store.persist.hasHydrated()).toBe(true);
    expect(store.getState().apartments).toEqual([]);
  });

  it("recovers from wrong-shape saved data (apartments: null)", async () => {
    localStorage.setItem(KEY, JSON.stringify({ state: { apartments: null }, version: 1 }));
    const store = await loadStore();
    expect(store.persist.hasHydrated()).toBe(true);
    expect(store.getState().apartments).toEqual([]);
  });

  it("still works in memory when storage access throws", async () => {
    vi.spyOn(localStorage, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const store = await loadStore();
    expect(store.persist.hasHydrated()).toBe(true);
    store.getState().addApartment({ name: "A1" });
    expect(store.getState().apartments).toHaveLength(1);
  });

  it("restores valid saved data", async () => {
    localStorage.setItem(KEY, JSON.stringify({ state: { apartments: [{ id: "x", name: "A1" }] }, version: 1 }));
    const store = await loadStore();
    expect(store.getState().apartments).toEqual([{ id: "x", name: "A1" }]);
  });

  it("generates ids when crypto.randomUUID is unavailable (plain http)", async () => {
    vi.stubGlobal("crypto", {});
    const store = await loadStore();
    const a = store.getState().addApartment({ name: "A" });
    const b = store.getState().addApartment({ name: "B" });
    expect(a).toBeTruthy();
    expect(a).not.toBe(b);
    vi.unstubAllGlobals();
  });
});
