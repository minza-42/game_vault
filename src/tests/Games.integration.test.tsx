import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Games from "../pages/Games";
import type { Game } from "../types/Game";

vi.mock("../services/gameService", () => ({
  getGames: vi.fn(),
}));

vi.mock("../hooks/useDeleteAllGames", () => ({
  default: () => ({
    removeAllGames: vi.fn(),
    loading: false,
    error: null,
  }),
}));

import { getGames } from "../services/gameService";

const mockGames: Game[] = [
  {
    id: "1",
    title: "Hollow Knight",
    platform: "PC",
    status: "playing",
    rating: 5,
    coverUrl: "https://example.com/game.jpg",
    notes: "",
    createdAt: "2026-12-29T10:00:00.000Z",
    updatedAt: "2026-12-29T10:00:00.000Z",
  },
  {
    id: "2",
    title: "Stardew Valley",
    platform: "PC",
    status: "want",
    rating: 4,
    coverUrl: "https://example.com/game.jpg",
    notes: "",
    createdAt: "2026-12-29T10:00:00.000Z",
    updatedAt: "2026-12-29T10:00:00.000Z",
  },
];

function renderGames() {
  return render(
    <MemoryRouter>
      <Games />
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
});

describe("Games integration tests", () => {
  it("should display games when API request succeeds", async () => {
    vi.mocked(getGames).mockResolvedValue(mockGames);

    renderGames();

    expect(await screen.findByText("Hollow Knight")).toBeInTheDocument();
    expect(screen.getByText("Stardew Valley")).toBeInTheDocument();
  });

  it("should display loading message while games are loading", () => {
    vi.mocked(getGames).mockReturnValue(new Promise(() => {}));

    renderGames();

    expect(screen.getByText("Loading games...")).toBeInTheDocument();
  });

  it("should display error message when API request fails", async () => {
    vi.mocked(getGames).mockRejectedValue(new Error("Could not fetch games"));

    renderGames();

    await waitFor(() => {
      expect(
        screen.getByText("Error: Could not fetch games"),
      ).toBeInTheDocument();
    });
  });
});
