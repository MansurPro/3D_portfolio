import { lazy, Suspense, useEffect, useState } from "react";
import { startScroll } from "./scroll";
import Nav from "./components/Nav";
import Rail from "./components/Rail";
import Hero from "./components/Hero";
import Research from "./components/Research";
import Log from "./components/Log";
import Rigs from "./components/Rigs";
import Toolkit from "./components/Toolkit";
import Contact from "./components/Contact";

// three.js is most of the bundle; the page text paints first.
const Bay = lazy(() => import("./scene/Bay"));

const webgl = () => {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
};

const App = () => {
  const [bay, setBay] = useState(false);
  useEffect(() => {
    startScroll();
    if (!webgl()) return;
    // boot three.js once the page is idle, so it never blocks the first paint or input
    const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 200));
    const id = idle(() => setBay(true), { timeout: 1500 });
    return () => (window.cancelIdleCallback ?? clearTimeout)(id);
  }, []);

  return (
    <>
      <a href="#research" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-ground">
        Skip to content
      </a>
      {bay && (
        <Suspense fallback={null}>
          <Bay />
        </Suspense>
      )}
      <Nav />
      <Rail />
      <main className="relative z-10">
        <Hero />
        <Research />
        <Log />
        <Rigs />
        <Toolkit />
        <Contact />
      </main>
    </>
  );
};

export default App;
