import Settings from "./pages/Settings";
import MyProfile from "./pages/MyProfile";
import MyRecordings from "./pages/MyRecordings";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import RecordMusic from "./pages/RecordMusic";

function App() {
  return (
    <Routes>
      <Route path="/settings" element={<Settings />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/my-profile" element={<MyProfile />} />
      <Route path="/my-recordings" element={<MyRecordings />} />
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/record" element={<RecordMusic />} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
