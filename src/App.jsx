import HomePage from "./pages/HomePage.jsx";
import QuotePage from "./pages/QuotePage.jsx";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  return path === "/quote" ? <QuotePage /> : <HomePage />;
}
