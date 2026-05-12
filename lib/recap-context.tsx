"use client";

import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from "react";
import { mockMatch, mockUser } from "./mock-match";

interface RecapContextType {
  recap: string;
  isLoading: boolean;
  isReady: boolean;
}

const RecapContext = createContext<RecapContextType>({
  recap: "",
  isLoading: false,
  isReady: false,
});

export function useRecap() {
  return useContext(RecapContext);
}

export function RecapProvider({ children }: { children: ReactNode }) {
  const [recap, setRecap] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    async function fetchRecap() {
      try {
        const response = await fetch("/api/generate-recap", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ match: mockMatch, user: mockUser }),
        });

        if (response.ok) {
          const data = await response.json();
          setRecap(data.recap);
        } else {
          // Fallback recap if API fails
          setRecap(
            `Remember ${mockMatch.name}?\n\nFive weeks ago, you both connected over ${mockMatch.sharedInterests[0].toLowerCase()} and ${mockMatch.sharedInterests[1].toLowerCase()}.\n\n${mockMatch.questionnaireSnippet}\n\nWe're checking in to see what's grown since then.`
          );
        }
      } catch {
        // Fallback recap
        setRecap(
          `Remember ${mockMatch.name}?\n\nFive weeks ago, you both connected over ${mockMatch.sharedInterests[0].toLowerCase()} and ${mockMatch.sharedInterests[1].toLowerCase()}.\n\n${mockMatch.questionnaireSnippet}\n\nWe're checking in to see what's grown since then.`
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchRecap();
  }, []);

  return (
    <RecapContext.Provider value={{ recap, isLoading, isReady: !isLoading && recap.length > 0 }}>
      {children}
    </RecapContext.Provider>
  );
}
