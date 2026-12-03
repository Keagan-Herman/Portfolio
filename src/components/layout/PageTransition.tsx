"use client";

import { useContext, useRef } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "framer-motion";
import { LayoutRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { usePathname } from "next/navigation";

// HACK(keagan): App Router swaps the router context immediately, which would make the exiting page
// render the new route. Freezing it keeps the old page intact while it animates out. Proper fix is
// framework support for exit animations.
function FrozenRoute({ children }: { children: React.ReactNode }) {
  const context = useContext(LayoutRouterContext);
  const frozen = useRef(context).current;
  return <LayoutRouterContext.Provider value={frozen}>{children}</LayoutRouterContext.Provider>;
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        {/* popLayout keeps the old page mounted next to the new one, which shared layoutId elements need. */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.main
            key={pathname}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-x-clip bg-parchment text-ink selection:bg-ember selection:text-parchment"
          >
            <FrozenRoute>{children}</FrozenRoute>
          </motion.main>
        </AnimatePresence>
      </LayoutGroup>
    </MotionConfig>
  );
}
