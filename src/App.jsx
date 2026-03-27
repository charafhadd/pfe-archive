import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UploadPDF from "./pages/UploadPDF";
import SearchPage from "./pages/SearchPage";
import ViewerPage from "./pages/ViewerPage";
import UsersPage from "./pages/UsersPage";
import FilieresPage from "./pages/FilieresPage";
import AnneesPage from "./pages/AnneesPage";
import DocumentsPage from "./pages/DocumentsPage";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />
          <Route path="/documents" element={
            <ProtectedRoute><DocumentsPage /></ProtectedRoute>
          } />
          <Route path="/upload" element={
            <ProtectedRoute roles={["admin"]}><UploadPDF /></ProtectedRoute>
          } />
          <Route path="/filieres" element={
            <ProtectedRoute roles={["admin"]}><FilieresPage /></ProtectedRoute>
          } />
          <Route path="/annees" element={
            <ProtectedRoute roles={["admin"]}><AnneesPage /></ProtectedRoute>
          } />
          <Route path="/search" element={
            <ProtectedRoute><SearchPage /></ProtectedRoute>
          } />
          <Route path="/viewer/:id" element={
            <ProtectedRoute><ViewerPage /></ProtectedRoute>
          } />
          <Route path="/users" element={
            <ProtectedRoute roles={["admin"]}><UsersPage /></ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}