import { describe, it, expect, vi, afterEach } from "vitest";
import { getGames, getGame, createGame } from "../services/gameService";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("getGames", () => {
  it("should return games when the API request is successful", async () => {
    const mockGames = [
      {
        id: "1",
        title: "Hollow Knight",
        platform: "PC",
        status: "playing",
      },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockGames),
      }),
    );

    const result = await getGames();

    expect(result).toEqual(mockGames);
    expect(fetch).toHaveBeenCalledOnce();
  });

  it("should throw an error when the API request fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
      }),
    );

    await expect(getGames()).rejects.toThrow("Could not fetch games");
  });
});

describe("getGame", () => {
  it("should return a game when the API request is successful", async () => {
    const mockGame = {
      id: "1",
      title: "Hollow Knight",
      platform: "PC",
      status: "playing",
    };

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockGame),
      }),
    );

    const result = await getGame("1");

    expect(result).toEqual(mockGame);
    expect(fetch).toHaveBeenCalledOnce();
  });

  it("should throw Game not found when the game does not exist", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
      }),
    );

    await expect(getGame("999")).rejects.toThrow("Game not found");
  });

  it("should handle other API errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    await expect(getGame("1")).rejects.toThrow("Could not fetch game (500)");
  });
});

describe("createGame", () => {
  it("should create a game when the API request is successful", async () => {
    const newGame = {
      title: "Stardew Valley",
      platform: "PC",
      status: "playing" as const,
    };

    const mockResponse = {
      id: "2",
      ...newGame,
    };

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    vi.stubGlobal("fetch", mockFetch);

    const result = await createGame(newGame);

    expect(result).toEqual(mockResponse);
    expect(mockFetch).toHaveBeenCalledOnce();

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining("/games"),
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }),
    );
  });

  it("should throw an error when creating a game fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
      }),
    );

    await expect(
      createGame({
        title: "Stardew Valley",
        platform: "PC",
        status: "playing",
      }),
    ).rejects.toThrow("Could not create game");
  });
});
