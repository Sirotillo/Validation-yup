import { useDarkMode } from "../hooks/useDarkmode";

export default function DarkModeToggle() {
  const [darkMode, setDarkMode] = useDarkMode();

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="px-4 py-2 rounded-xl shadow-md bg-indigo-500 text-white hover:bg-indigo-600 transition"
    >
      {darkMode ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
