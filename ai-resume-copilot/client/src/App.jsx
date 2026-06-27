import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrowserRouter, NavLink, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import { AppStateProvider } from "./context/AppStateContext";
import InputPage from "./pages/InputPage";
import ResultsPage from "./pages/ResultsPage";
import CoachPage from "./pages/CoachPage";
import InterviewPage from "./pages/InterviewPage";

const THEME_STORAGE_KEY = "ai-resume-analyser-theme";

function getInitialTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function App() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [jobType, setJobType] = useState("hybrid");
  const [minScore, setMinScore] = useState(35);
  const [theme, setTheme] = useState(getInitialTheme);
  const [result, setResult] = useState(null);
  const [savedRewriteBullets, setSavedRewriteBullets] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const stateValue = {
    file,
    setFile,
    jobDescription,
    setJobDescription,
    jobType,
    setJobType,
    minScore,
    setMinScore,
    result,
    setResult,
    savedRewriteBullets,
    setSavedRewriteBullets,
    error,
    setError,
    loading,
    setLoading,
    theme,
    setTheme,
  };

  return (
    <BrowserRouter>
      <AppStateProvider value={stateValue}>
        <main className={`app-shell theme-${theme}`}>
          <div className="bg-orb bg-orb-one" />
          <div className="bg-orb bg-orb-two" />

          <header className="app-topbar fade-up">
            <div>
              <p className="product-kicker">AI Resume Analyser</p>
              <h2 className="product-title">Resume Intelligence Workspace</h2>
            </div>

            <div className="topbar-actions">
              <nav className="top-nav">
                <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                  Input
                </NavLink>
                <NavLink to="/results" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                  Results
                </NavLink>
                <NavLink to="/coach" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                  Coach
                </NavLink>
                <NavLink to="/interview" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                  Interview
                </NavLink>
              </nav>
              <button
                type="button"
                className="theme-toggle"
                onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
                aria-label="Toggle color theme"
              >
                {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
              </button>
            </div>
          </header>

          <AnimatedRoutes />
        </main>
      </AppStateProvider>
    </BrowserRouter>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<InputPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/coach" element={<CoachPage />} />
          <Route path="/interview" element={<InterviewPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default App;