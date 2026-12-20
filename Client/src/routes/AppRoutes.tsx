import { Route, Routes, useLocation } from "react-router-dom";
import LenisScroll from "../components/LenisScroll";
import Navbar from "../components/Navbar";
import HomePage from "../pages/HomePage";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import TermsOfService from "../pages/TermsOfService";
import ProtectedRoute from "../components/guards/ProtectedRoute";
import Dashboard from "../pages/Dashboard";
import Footer from "../components/Footer";
import { useLogout } from "../hooks/auth/useLogout";
import Login from "../pages/Login";

export default function AppRoutes() {
  const location = useLocation();
  const hideLayout =
    ["/login", "/privacy", "/terms"].includes(location.pathname) ||
    location.pathname.startsWith("/dashboard");
  const { mutateAsync: logout } = useLogout();

  return (
    <>
      <LenisScroll />
      {!hideLayout && <Navbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard logout={logout} />} />
          <Route
            path="/dashboard/assistant"
            element={<Dashboard logout={logout} pageTitle="AI Assistant" />}
          />
          <Route
            path="/dashboard/popup-design"
            element={<Dashboard logout={logout} pageTitle="Popup Design" />}
          />
          <Route
            path="/dashboard/knowledge"
            element={<Dashboard logout={logout} pageTitle="Knowledge Base" />}
          />
          <Route
            path="/dashboard/settings"
            element={<Dashboard logout={logout} pageTitle="Settings" />}
          />
        </Route>
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
}