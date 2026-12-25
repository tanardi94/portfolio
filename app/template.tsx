'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

// Templates remount on every route change. The first mount is the initial page load,
// which must paint immediately; later mounts are client-side navigations and get the
// trace line plus a short content settle.
let hasMounted = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [entering] = useState(() => hasMounted);

  useEffect(() => {
    hasMounted = true;
  }, []);

  const traceLine = (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-[var(--header-h)] z-[60] h-[3px] origin-left bg-accent"
      initial={reduce ? false : { scaleX: 0, opacity: 1 }}
      animate={reduce ? { opacity: 0 } : { scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: 1, times: [0, 0.55, 1], ease: [0.22, 1, 0.36, 1] }
      }
    />
  );

  if (entering && !reduce) {
    return (
      <>
        {traceLine}
        <motion.div
          className="flex flex-1 flex-col"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </>
    );
  }

  return (
    <>
      {traceLine}
      <div className="flex flex-1 flex-col">{children}</div>
    </>
  );
}
