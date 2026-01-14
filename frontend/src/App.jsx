import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginSelect from "./pages/LoginSelect";
import StudentLogin from "./pages/StudentLogin";
import LecturerLogin from "./pages/LecturerLogin";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginSelect />} />
        <Route path="/login" element={<LoginSelect />} />
        <Route path="/login/student" element={<StudentLogin />} />
        <Route path="/login/lecturer" element={<LecturerLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
