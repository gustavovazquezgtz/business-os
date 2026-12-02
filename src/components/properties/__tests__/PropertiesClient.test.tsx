import { beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PropertiesClient } from "../PropertiesClient";
import { usePropertiesStore } from "@/store/properties";
import type { PropertiesStrings } from "../strings";

// Every string resolves to its own key, so tests can find elements by key.
const t = new Proxy({}, { get: (_, k) => (k === "errors" ? {} : String(k)) }) as unknown as PropertiesStrings;

describe("Mark vacant while editing", () => {
  beforeEach(() => {
    cleanup();
    usePropertiesStore.setState({
      apartments: [
        {
          id: "a1",
          name: "A1",
          lease: { tenantName: "Ana", startDate: "2026-01-01", endDate: "2026-12-31", monthlyRent: 5000, dueDay: 1 },
        },
      ],
    });
  });

  it("does not let Save restore the lease that was just removed", async () => {
    const user = userEvent.setup();
    render(<PropertiesClient t={t} />);

    await user.click(screen.getByLabelText("edit A1"));
    await user.click(screen.getByText("markVacant"));
    expect(usePropertiesStore.getState().apartments[0].lease).toBeUndefined();

    // The edit form closed, so there is no Save button that could write the old lease back.
    expect(screen.queryByText("save")).toBeNull();
    expect(usePropertiesStore.getState().apartments[0].lease).toBeUndefined();
  });
});
