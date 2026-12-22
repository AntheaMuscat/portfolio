import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import type { RootState } from "../../app/store";
import type { Project } from "../projects/types";
import { renderWithProviders } from "../../test/renderWithProviders";
import CommandPalette from "./CommandPalette";

const project: Project = {
  id: "novawatch",
  title: "NovaWatch",
  summary: "A summary.",
  category: "web",
  tech: ["Vue"],
  year: 2025,
  featured: false,
  description: "A description.",
  cover: "/images/projects/novawatch.webp",
  coverAlt: "NovaWatch dashboard",
};

// Projects already loaded, so opening the palette does not try to fetch them
const loaded: Partial<RootState> = {
  projects: {
    items: [project],
    status: "succeeded",
    error: null,
    selectedId: null,
    filters: { category: "all", sortBy: "newest" },
  },
};

function CurrentPath() {
  return <p data-testid="path">{useLocation().pathname}</p>;
}

function renderPalette() {
  return renderWithProviders(
    <>
      <CommandPalette />
      <Routes>
        <Route path="*" element={<CurrentPath />} />
      </Routes>
    </>,
    { preloadedState: loaded },
  );
}

// jsdom does not play CSS animations, so the test ends the exit animation itself.
// jsdom also has no AnimationEvent, so React listens for the older prefixed event name; fire both
function finishClosing() {
  const dialog = screen.getByRole("dialog", { name: "Command palette" });
  fireEvent.animationEnd(dialog);
  fireEvent(dialog, new Event("webkitAnimationEnd", { bubbles: true }));
}

describe("CommandPalette", () => {
  it("opens with Ctrl+K and focuses the search box", async () => {
    const user = userEvent.setup();
    renderPalette();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.keyboard("{Control>}k{/Control}");

    expect(
      screen.getByRole("dialog", { name: "Command palette" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Search" })).toHaveFocus();
  });

  it("filters the results as the user types, including projects from Redux", async () => {
    const user = userEvent.setup();
    renderPalette();
    await user.keyboard("{Control>}k{/Control}");

    await user.keyboard("nova");

    expect(screen.getAllByRole("option")).toHaveLength(1);
    expect(screen.getByRole("option", { name: /NovaWatch/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("status")).toHaveTextContent("1 result");
  });

  it("runs the selected command with the keyboard and closes", async () => {
    const user = userEvent.setup();
    renderPalette();
    await user.keyboard("{Control>}k{/Control}");

    await user.keyboard("contact");
    await user.keyboard("{Enter}");
    finishClosing();

    expect(screen.getByTestId("path")).toHaveTextContent("/contact");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes with Escape without running anything", async () => {
    const user = userEvent.setup();
    renderPalette();
    await user.keyboard("{Control>}k{/Control}");

    await user.keyboard("{ArrowDown}{Escape}");
    finishClosing();

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByTestId("path")).toHaveTextContent("/");
  });
});
