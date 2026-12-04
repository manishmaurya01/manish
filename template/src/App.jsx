import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Outlet from "./Components/Layout/Outlet/Outlet";
import Login from "./Pages/Auth/Login/Login";
import Dashboard from "./Pages/Home/Dashboard";
import Transactions from "./Components/Transactions/Transactions";
function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route element={<Outlet />}>
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
