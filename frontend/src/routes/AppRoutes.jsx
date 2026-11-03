import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Pricing from "@/pages/Pricing";
import Register from "@/pages/Register";
import Templates from "@/pages/Templates";
import FormPage from "@/pages/FormPage";
import PreviewPage from "@/pages/PreviewPage";
import PublicFormPage from "@/pages/PublicFormPage";
import ThankYou from "@/pages/ThankYou";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import NotFound from "@/pages/NotFound";
import AppLayout from "@/components/common/AppLayout";
import ProfilePage from "@/pages/ProfilePage";


// Admin Imports
import AdminLayout from "@/components/layout/AdminLayout";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminUsers from "@/pages/admin/AdminUsers";
import AdminSubscriptions from "@/pages/admin/AdminSubscriptions";
import AdminProfile from "@/pages/admin/AdminProfile";
import AdminTemplates from "@/pages/admin/AdminTemplates";
import TemplateCreation from "@/pages/admin/TemplateCreation";

function RequireAuth() {
  return localStorage.getItem("token") ? <Outlet /> : <Navigate to="/login" replace />;
}

function RequireAdmin() {
  if (!localStorage.getItem("token")) return <Navigate to="/login" replace />;
  return localStorage.getItem("userRole") === "admin" ? <Outlet /> : <Navigate to="/" replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/pricing" element={<Pricing />} />
      </Route>

      <Route element={<RequireAuth />}>
        <Route path="/builder/:formId" element={<FormPage />} />
        <Route path="/builder/:formId/:slug" element={<FormPage />} />
        <Route path="/create-form" element={<FormPage />} />
        <Route path="/form" element={<FormPage />} />
      </Route>
      <Route path="/preview" element={<PreviewPage />} />
      <Route path="/f/:id" element={<PublicFormPage />} />
      <Route path="/thank-you" element={<ThankYou />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />

      <Route element={<RequireAdmin />}>
        <Route path="/admin/template-creation" element={<TemplateCreation />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="subscriptions" element={<AdminSubscriptions />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="templates" element={<AdminTemplates />} />
        </Route>
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<ProfilePage />} />

      
      {/* Catch-all must remain at the very bottom */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
