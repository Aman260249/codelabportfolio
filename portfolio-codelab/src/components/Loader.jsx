import { useEffect, useRef } from "react";
import {
  motion,
  animate,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import logo from "../assets/logo.png";

const Loader = ({ onFinish }) => {
  const reduceMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const percent = useTransform(progress, (v) => `${Math.round(v * 100)}%`);

  // latest onFinish yaad rakhne ke liye
  const finishRef = useRef(onFinish);
  finishRef.current = onFinish;

  useEffect(() => {
    let cancelled = false;
    let controls;
    let handleLoad;

    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === "complete") return resolve();
      handleLoad = () => resolve();
      window.addEventListener("load", handleLoad, { once: true });
    });

    const run = async () => {
      // pehle 90% tak
      controls = animate(progress, 0.9, {
        duration: 1.4,
        ease: [0.65, 0, 0.35, 1],
      });
      await controls;
      await pageLoaded; // page load hone ka wait
      if (cancelled) return;

      controls = animate(progress, 1, { duration: 0.35 });
      await controls;
      if (!cancelled) finishRef.current();
    };

    run();

    return () => {
      cancelled = true;
      controls?.stop();
      window.removeEventListener("load", handleLoad);
    };
  }, [progress]);

  return (
    <motion.div
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-8 bg-(--color-bg)"
      exit={reduceMotion ? { opacity: 0 } : { y: "-100%" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.img
        src={logo}
        alt="logo"
        className="h-14 md:h-20 object-contain"
        initial={reduceMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
      />

      <div className="w-48">
        <div className="h-px bg-(--color-border) overflow-hidden">
          <motion.div
            className="h-full origin-left bg-(--color-accent)"
            style={{ scaleX: progress }}
          />
        </div>
        <motion.span className="mt-3 block text-right text-sm tabular-nums text-(--color-muted)">
          {percent}
        </motion.span>
      </div>
    </motion.div>
  );
};

export default Loader;