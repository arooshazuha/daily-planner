/**
 * App.tsx — Root component.
 * Sets up router with auth-protected routes.
 */
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PlannerProvider } from "./context/PlannerContext";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import PlannerPage from "./pages/PlannerPage";
import ProtectedRoute from "./components/UI/ProtectedRoute";

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public routes */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />

                    {/* Protected planner route — wrap in PlannerProvider */}
                    <Route
                        path="/planner"
                        element={
                            <ProtectedRoute>
                                <PlannerProvider>
                                    <PlannerPage />
                                </PlannerProvider>
                            </ProtectedRoute>
                        }
                    />

                    {/* Default redirect */}
                    <Route path="/" element={<Navigate to="/planner" replace />} />
                    <Route path="*" element={<Navigate to="/planner" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}
