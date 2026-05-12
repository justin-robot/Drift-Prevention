"use client";

import { useReducer, useEffect, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Wordmark } from "@/components/ui/Wordmark";
import { mockMatch } from "@/lib/mock-match";
import { streamReachout, mockStreamReachout } from "@/lib/api";
import { useRecap } from "@/lib/recap-context";
import type { CheckinState } from "@/lib/types";

// State machine types
interface PageState {
  screen: CheckinState;
  message: string;
  recap: string;
  outcomeRecorded: boolean;
}

type CheckinAction =
  | { type: "SET_RECAP"; recap: string }
  | { type: "CONTINUE_TO_CHECKIN" }
  | { type: "SELECT_STILL_BUILDING" }
  | { type: "SELECT_RAN_COURSE" }
  | { type: "SELECT_DRIFTED" }
  | { type: "START_GENERATING" }
  | { type: "APPEND_TEXT"; text: string }
  | { type: "GENERATION_COMPLETE" }
  | { type: "UPDATE_MESSAGE"; message: string }
  | { type: "REGENERATE" }
  | { type: "SEND" };

const initialState: PageState = {
  screen: "RECAP",
  message: "",
  recap: "",
  outcomeRecorded: false,
};

function reducer(state: PageState, action: CheckinAction): PageState {
  switch (action.type) {
    case "SET_RECAP":
      return { ...state, recap: action.recap };
    case "CONTINUE_TO_CHECKIN":
      return { ...state, screen: "INITIAL" };
    case "SELECT_STILL_BUILDING":
      return { ...state, screen: "STILL_BUILDING", outcomeRecorded: true };
    case "SELECT_RAN_COURSE":
      return { ...state, screen: "RAN_COURSE", outcomeRecorded: true };
    case "SELECT_DRIFTED":
      return { ...state, screen: "DRIFTED", outcomeRecorded: true };
    case "START_GENERATING":
      return { ...state, screen: "GENERATING", message: "" };
    case "APPEND_TEXT":
      return { ...state, message: state.message + action.text };
    case "GENERATION_COMPLETE":
      return { ...state, screen: "EDITING" };
    case "UPDATE_MESSAGE":
      return { ...state, message: action.message };
    case "REGENERATE":
      return { ...state, screen: "GENERATING", message: "" };
    case "SEND":
      return { ...state, screen: "SENT" };
    default:
      return state;
  }
}

// Animation variants
const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const transition = { duration: 0.3, ease: "easeOut" as const };

// Response card data
const responseCards = [
  {
    id: "still-building",
    action: { type: "SELECT_STILL_BUILDING" } as const,
    title: "Still building something",
    subtitle: "Things are progressing, in whatever form that takes.",
  },
  {
    id: "drifted",
    action: { type: "SELECT_DRIFTED" } as const,
    title: "Drifted, but I'd like to reconnect",
    subtitle: "Life got busy. I'd like to reach out.",
  },
  {
    id: "ran-course",
    action: { type: "SELECT_RAN_COURSE" } as const,
    title: "Ran its course",
    subtitle: "We've moved on, and that's okay.",
  },
];

export default function CheckinPage() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const isDev = process.env.NODE_ENV === "development";
  const { recap: preloadedRecap, isLoading: recapLoading } = useRecap();

  // Sync preloaded recap to state
  useEffect(() => {
    if (preloadedRecap && !state.recap) {
      dispatch({ type: "SET_RECAP", recap: preloadedRecap });
    }
  }, [preloadedRecap, state.recap]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Email Header */}
      <header className="pt-8 md:pt-12 pb-6 text-center">
        <Wordmark size="md" className="text-foreground" />
        <p className="text-muted text-sm mt-2">Date Drop · Week 5 check-in</p>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pb-12">
        <div className="max-w-2xl w-full">
          <AnimatePresence mode="wait">
            {state.screen === "RECAP" && (
              <RecapScreen
                key="recap"
                recap={state.recap}
                isLoading={recapLoading && !state.recap}
                dispatch={dispatch}
              />
            )}
            {state.screen === "INITIAL" && (
              <CheckinScreen key="initial" dispatch={dispatch} />
            )}
            {state.screen === "STILL_BUILDING" && (
              <StillBuildingScreen key="still-building" />
            )}
            {state.screen === "RAN_COURSE" && (
              <RanCourseScreen key="ran-course" />
            )}
            {state.screen === "DRIFTED" && (
              <DriftedScreen key="drifted" dispatch={dispatch} />
            )}
            {state.screen === "GENERATING" && (
              <GeneratingScreen
                key="generating"
                message={state.message}
                dispatch={dispatch}
              />
            )}
            {state.screen === "EDITING" && (
              <EditingScreen
                key="editing"
                message={state.message}
                dispatch={dispatch}
              />
            )}
            {state.screen === "SENT" && <SentScreen key="sent" />}
          </AnimatePresence>
        </div>
      </main>

      {/* Dev Mode Banner */}
      {isDev && state.outcomeRecorded && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-foreground/10 text-foreground/70 text-xs px-4 py-2 rounded-full">
          Outcome flag recorded: {state.screen}
        </div>
      )}
    </div>
  );
}

// Stagger animation variants for recap text
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

// Recap Screen - AI-generated relationship summary (preloaded from context)
function RecapScreen({
  recap,
  isLoading,
  dispatch,
}: {
  recap: string;
  isLoading: boolean;
  dispatch: React.Dispatch<CheckinAction>;
}) {

  // Parse recap into structured sections
  const parseRecap = (text: string) => {
    const lines = text.split(/\n\n|(?<=[.!?])\s+(?=[A-Z])/);
    const sections: { type: "header" | "body" | "closing"; text: string }[] = [];

    lines.forEach((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return;

      if (i === 0 && trimmed.toLowerCase().includes("remember")) {
        sections.push({ type: "header", text: trimmed });
      } else if (trimmed.toLowerCase().includes("checking in") || trimmed.toLowerCase().includes("grown since")) {
        sections.push({ type: "closing", text: trimmed });
      } else {
        sections.push({ type: "body", text: trimmed });
      }
    });

    return sections;
  };

  const sections = recap ? parseRecap(recap) : [];

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="py-8 md:py-16"
    >
      <div className="mb-12">
        {isLoading ? (
          <div className="space-y-6">
            <div className="h-10 bg-card-bg/50 rounded-lg animate-pulse w-2/3" />
            <div className="space-y-3 pt-4">
              <div className="h-5 bg-card-bg/50 rounded animate-pulse" />
              <div className="h-5 bg-card-bg/50 rounded animate-pulse w-11/12" />
              <div className="h-5 bg-card-bg/50 rounded animate-pulse w-4/5" />
            </div>
            <div className="space-y-3 pt-2">
              <div className="h-5 bg-card-bg/50 rounded animate-pulse w-5/6" />
              <div className="h-5 bg-card-bg/50 rounded animate-pulse w-3/4" />
            </div>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {sections.map((section, i) => (
              <motion.p
                key={i}
                variants={fadeInUp}
                className={
                  section.type === "header"
                    ? "font-serif text-3xl md:text-4xl text-foreground leading-tight"
                    : section.type === "closing"
                    ? "text-muted text-lg leading-relaxed pt-4 border-t border-card-border/50"
                    : "text-foreground text-lg md:text-xl leading-relaxed"
                }
              >
                {section.text}
              </motion.p>
            ))}
          </motion.div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.4 }}
      >
        <button
          onClick={() => dispatch({ type: "CONTINUE_TO_CHECKIN" })}
          disabled={isLoading}
          className="w-full sm:w-auto px-10 py-4 rounded-full bg-accent text-white hover:bg-accent/90 transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed text-lg"
        >
          Continue
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="mt-16"
      >
        <EmailFooter />
      </motion.div>
    </motion.div>
  );
}

// Checkin Screen with Response Cards (formerly InitialScreen)
function CheckinScreen({
  dispatch,
}: {
  dispatch: React.Dispatch<CheckinAction>;
}) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
    >
      {/* Greeting */}
      <div className="mb-8">
        <p className="font-serif text-2xl md:text-3xl text-foreground mb-4">
          How are things going?
        </p>
        <p className="text-muted text-base leading-relaxed">
          Let us know where you and {mockMatch.name} stand.
        </p>
      </div>

      {/* Response Cards */}
      <div className="space-y-4 mb-12">
        {responseCards.map((card) => (
          <ResponseCard
            key={card.id}
            title={card.title}
            subtitle={card.subtitle}
            onClick={() => dispatch(card.action)}
          />
        ))}
      </div>

      {/* Email Footer */}
      <EmailFooter />
    </motion.div>
  );
}

// Response Card Component
function ResponseCard({
  title,
  subtitle,
  onClick,
}: {
  title: string;
  subtitle: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      className="w-full text-left p-5 md:p-6 rounded-2xl border border-card-border bg-card-bg/30 hover:bg-card-bg hover:border-accent/30 transition-colors duration-300 group cursor-pointer"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <h3 className="font-serif text-lg md:text-xl text-foreground mb-1 group-hover:text-accent transition-colors duration-300">
        {title}
      </h3>
      <p className="text-muted text-sm md:text-base">{subtitle}</p>
    </motion.button>
  );
}

// Still Building Acknowledgment Screen
function StillBuildingScreen() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="text-center py-8 md:py-16"
    >
      <div className="mb-12">
        <p className="font-serif text-2xl md:text-3xl text-foreground mb-4">
          Glad to hear it.
        </p>
        <p className="text-muted text-lg">
          We&apos;ll check back in a few weeks.
        </p>
      </div>
      <EmailFooter centered />
    </motion.div>
  );
}

// Ran Course Acknowledgment Screen
function RanCourseScreen() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="text-center py-8 md:py-16"
    >
      <div className="mb-12">
        <p className="font-serif text-2xl md:text-3xl text-foreground mb-4">
          Thanks for letting us know.
        </p>
        <p className="text-muted text-lg">Your next match drops Friday.</p>
      </div>
      <EmailFooter centered />
    </motion.div>
  );
}

// Drifted Screen - Transition message before generating
function DriftedScreen({
  dispatch,
}: {
  dispatch: React.Dispatch<CheckinAction>;
}) {
  useEffect(() => {
    // Auto-advance to GENERATING after a brief delay
    const timer = setTimeout(() => {
      dispatch({ type: "START_GENERATING" });
    }, 1500);
    return () => clearTimeout(timer);
  }, [dispatch]);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="text-center py-8 md:py-16"
    >
      <div className="mb-12">
        <p className="font-serif text-2xl md:text-3xl text-foreground mb-4">
          Reaching out after a gap is awkward.
        </p>
        <p className="text-muted text-lg mb-2">
          Here&apos;s a draft to make it easier — edit it however you want.
        </p>
      </div>
      <EmailFooter centered />
    </motion.div>
  );
}

// Generating Screen - Streaming AI message
function GeneratingScreen({
  message,
  dispatch,
}: {
  message: string;
  dispatch: React.Dispatch<CheckinAction>;
}) {
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    async function generate() {
      try {
        // Try real API first, fall back to mock
        let generator: AsyncGenerator<string>;
        try {
          generator = streamReachout(mockMatch);
          // Test if we can get first chunk
          const first = await generator.next();
          if (!first.done && first.value) {
            dispatch({ type: "APPEND_TEXT", text: first.value });
          }
        } catch {
          // Fall back to mock generator
          generator = mockStreamReachout(mockMatch);
        }

        for await (const chunk of generator) {
          dispatch({ type: "APPEND_TEXT", text: chunk });
        }
        dispatch({ type: "GENERATION_COMPLETE" });
      } catch (error) {
        console.error("Generation failed:", error);
        // Fall back to mock on any error
        for await (const chunk of mockStreamReachout(mockMatch)) {
          dispatch({ type: "APPEND_TEXT", text: chunk });
        }
        dispatch({ type: "GENERATION_COMPLETE" });
      }
    }

    generate();
  }, [dispatch]);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="py-8"
    >
      <div className="mb-6">
        <p className="text-muted text-sm mb-2" data-generating>
          Writing...
        </p>
        <textarea
          readOnly
          value={message}
          className="w-full min-h-[180px] p-4 rounded-xl border border-card-border bg-card-bg/50 text-foreground resize-none focus:outline-none"
          placeholder="Generating message..."
        />
      </div>
      <EmailFooter />
    </motion.div>
  );
}

// Editing Screen - Editable message with buttons
function EditingScreen({
  message,
  dispatch,
}: {
  message: string;
  dispatch: React.Dispatch<CheckinAction>;
}) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="py-8"
    >
      <div className="mb-6">
        <p className="text-muted text-sm mb-2">Edit your message:</p>
        <textarea
          value={message}
          onChange={(e) =>
            dispatch({ type: "UPDATE_MESSAGE", message: e.target.value })
          }
          className="w-full min-h-[180px] p-4 rounded-xl border border-card-border bg-card-bg/50 text-foreground resize-none focus:outline-none focus:border-accent/50 transition-colors"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <button
          onClick={() => dispatch({ type: "REGENERATE" })}
          className="px-6 py-3 rounded-full border border-card-border text-muted hover:text-foreground hover:border-foreground/30 transition-colors"
        >
          Regenerate
        </button>
        <button
          onClick={() => dispatch({ type: "SEND" })}
          className="flex-1 px-6 py-3 rounded-full bg-accent text-white hover:bg-accent/90 transition-colors font-medium"
        >
          Send to {mockMatch.name}
        </button>
      </div>

      <EmailFooter />
    </motion.div>
  );
}

// Sent Confirmation Screen
function SentScreen() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className="text-center py-8 md:py-16"
    >
      <div className="mb-12">
        <p className="font-serif text-2xl md:text-3xl text-foreground mb-4">
          Sent.
        </p>
        <p className="text-muted text-lg">
          We&apos;ll nudge {mockMatch.name} too — independently, so this feels
          organic on both sides.
        </p>
      </div>
      <EmailFooter centered />
    </motion.div>
  );
}

// Email Footer Component
function EmailFooter({ centered = false }: { centered?: boolean }) {
  return (
    <div className={centered ? "text-center" : ""}>
      <p className="font-serif italic text-muted mb-4">— The Date Drop team</p>
      <Wordmark size="sm" className="text-muted/60" />
    </div>
  );
}
