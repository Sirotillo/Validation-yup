import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import NetworkStatus from "./components/NetworkStatus";
import DarkModeToggle from "./components/DarkModeToggle";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <div className="flex justify-between items-center p-4 shadow bg-white dark:bg-gray-800">
          <nav className="flex gap-4">
            <Link to="/" className="hover:text-indigo-500">
              Home
            </Link>
            <Link to="/register" className="hover:text-indigo-500">
              Register
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <NetworkStatus />
            <DarkModeToggle />
          </div>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
