import type { Game, GameStatus } from "../types/Game";

const API_URL = "https://questlog-api.vercel.app/api";
const HANDLE = "gamevault-minai";
const BASE_URL = `${API_URL}/${HANDLE}`;

// GET - Fetch all games
export async function getGames(): Promise<Game[]> {
  const response = await fetch(`${BASE_URL}/games`);

  if (!response.ok) {
    throw new Error("Could not fetch games");
  }

  return response.json();
}

// GET - Fetch one game by ID
export async function getGame(id: string): Promise<Game> {
  const response = await fetch(`${BASE_URL}/games/${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Game not found");
    }

    throw new Error(`Could not fetch game (${response.status})`);
  }

  return response.json();
}

// POST - Create a new game
export interface NewGame {
  title: string;
  platform: string;
  status: GameStatus;
  rating?: number | null;
  coverUrl?: string;
  notes?: string;
}

// PATCH - Update an existing game
export interface UpdateGame {
  title?: string;
  platform?: string;
  status?: GameStatus;
  rating?: number | null;
  notes?: string;
  coverUrl?: string;
}

// Update an existing game
export async function updateGame(
  id: string,
  updates: UpdateGame,
): Promise<Game> {
  const response = await fetch(`${BASE_URL}/games/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    const errorDetails = await response.text();

    console.error("PATCH error:", {
      status: response.status,
      details: errorDetails,
      updates,
    });

    throw new Error(
      `Could not update game (${response.status}): ${errorDetails}`,
    );
  }

  return response.json();
}

// POST - Create a new game
export async function createGame(game: NewGame): Promise<Game> {
  const response = await fetch(`${BASE_URL}/games`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(game),
  });

  if (!response.ok) {
    throw new Error("Could not create game");
  }

  return response.json();
}

// DELETE - Remove a game
export async function deleteGame(id: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/games/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Could not delete game");
  }
}

// Delete all games from Questlog
export async function deleteAllGames(): Promise<void> {
  const games = await getGames();

  for (const game of games) {
    await deleteGame(game.id);
  }
}
