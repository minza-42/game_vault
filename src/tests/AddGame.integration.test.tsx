import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route, useLocation } from "react-router-dom";
import AddGame from "../pages/AddGame";
import useSaveGame from "../hooks/useSaveGame";

vi.mock("../hooks/useSaveGame", () => ({
  default: vi.fn(),
}));

function LocationDisplay() {
  const location = useLocation();
  return <p>Current path: {location.pathname}</p>;
}

function renderAddGame() {
  return render(
    <MemoryRouter initialEntries={["/games/add"]}>
      <Routes>
        <Route path="/games/add" element={<AddGame />} />
        <Route path="/games" element={<LocationDisplay />} />
      </Routes>
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.clearAllMocks();
});

describe("AddGame integration tests", () => {
  it("should save a game and navigate to the games page", async () => {
    const user = userEvent.setup();
    const saveGame = vi.fn().mockResolvedValue(undefined);

    vi.mocked(useSaveGame).mockReturnValue({
      saveGame,
      loading: false,
      error: null,
    });

    renderAddGame();

    await user.type(screen.getByLabelText("Game Title"), "Elden Ring");

    await user.selectOptions(screen.getByLabelText("Platform"), "PC");

    await user.selectOptions(screen.getByLabelText("Status"), "playing");

    await user.selectOptions(screen.getByLabelText("Rating"), "5");

    await user.click(screen.getByRole("button", { name: "+ Add Game" }));

    expect(saveGame).toHaveBeenCalledWith({
      title: "Elden Ring",
      platform: "PC",
      status: "playing",
      rating: 5,
      coverUrl: "",
      notes: "",
    });

    expect(await screen.findByText("Current path: /games")).toBeInTheDocument();
  });

  it("should display an error when saving a game fails", async () => {
    const user = userEvent.setup();
    const saveGame = vi
      .fn()
      .mockRejectedValue(new Error("Could not save game"));

    vi.mocked(useSaveGame).mockReturnValue({
      saveGame,
      loading: false,
      error: "Could not save game",
    });

    renderAddGame();

    await user.type(screen.getByLabelText("Game Title"), "Elden Ring");

    await user.selectOptions(screen.getByLabelText("Platform"), "PC");

    await user.click(screen.getByRole("button", { name: "+ Add Game" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Could not save game",
    );

    expect(saveGame).toHaveBeenCalledOnce();
  });
});
