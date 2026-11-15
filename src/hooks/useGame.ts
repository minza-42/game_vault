import { useEffect, useState } from "react";
import { getGame } from "../services/gameService";
import type { Game } from "../types/Game";

function useGame(id: string | undefined) {
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function fetchGame() {
      if (!id) {
        setGame(null);
        setError("Game ID is missing");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const data = await getGame(id);

        if (isActive) {
          setGame(data);
        }
      } catch (err) {
        if (isActive) {
          setError(err instanceof Error ? err.message : "Something went wrong");
          setGame(null);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchGame();

    return () => {
      isActive = false;
    };
  }, [id]);

  return { game, loading, error };
}

export default useGame;
