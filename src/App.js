import React, { Suspense } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import PerformanceDemo from "./components/PerformanceDemo";
import ErrorBoundary from "./components/ErrorBoundary";
import BuggyCounter from "./components/BuggyCounter";
import ModalPortal from "./components/ModalPortal";
import HOCExample from "./components/HOCExample";
import RenderPropsExample from "./components/RenderPropsExample";
import ControlledUncontrolled from "./components/ControlledUncontrolled";

// Lazy load component
const LazyLoaded = React.lazy(() => import("./components/LazyLoaded"));

export default function App() {
  return (
    <ThemeProvider>
      <div>
        <h1>⚡ Advanced React Core Demo</h1>

        {/* Context API + Avoid Prop Drilling */}
        <ThemeToggle />

        {/* Performance optimizations */}
        <PerformanceDemo />

        {/* Error Boundaries */}
        <ErrorBoundary>
          <BuggyCounter />
        </ErrorBoundary>

        {/* Portals */}
        <ModalPortal />

        {/* Lazy loading */}
        <Suspense fallback={<p>⏳ Loading component...</p>}>
          <LazyLoaded />
        </Suspense>

        {/* HOC Pattern */}
        <HOCExample />

        {/* Render Props Pattern */}
        <RenderPropsExample />

        {/* Controlled vs Uncontrolled */}
        <ControlledUncontrolled />
      </div>
    </ThemeProvider>
  );
}
