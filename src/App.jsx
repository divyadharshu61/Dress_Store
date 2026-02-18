import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Men from "./Component/Men";
import Women from "./Component/Women";
import Kids from "./Component/Kids";
import "./App.css";

function App() {
  return (
    <Router>
      <header>🛍️ Dress Store</header>

      <nav>
        <NavLink to="/">Men</NavLink>
        <NavLink to="/women">Women</NavLink>
        <NavLink to="/kids">Kids</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/kids" element={<Kids />} />
      </Routes>
    </Router>
  );
}

export default App;
