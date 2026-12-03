import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import SubmitTicket from "./pages/SubmitTicket";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <AuthProvider>
      <div className="relative min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-100">
        {/* Floating background blobs */}
        <div className="pointer-events-none fixed -top-24 -left-24 h-96 w-96 rounded-full bg-indigo-300/40 blur-3xl animate-float" />
        <div className="pointer-events-none fixed top-1/3 -right-24 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl animate-float [animation-delay:-4s]" />
        <div className="pointer-events-none fixed -bottom-24 left-1/3 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl animate-float [animation-delay:-7s]" />

        <div className="relative z-10">
          <Navbar />
          <Routes>
            <Route path="/" element={<SubmitTicket />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </AuthProvider>
  );
}