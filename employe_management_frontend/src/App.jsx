import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";


// =========================
// LAYOUT
// =========================

import MainLayout from "./components/MainLayout/MainLayout";


// =========================
// PAGES
// =========================

import Dashboard from "./pages/Dashboard/Dashboard";

import Employes from "./components/Employes/Employes";

import Attendance from "./pages/Attendance/Attendance";

import LeaveManagement from "./pages/leaveManagement/LeaveManagement";

import Projects from "./pages/projects/Projects";

import Settings from "./pages/settings/Settings";

import Profile from "./Profile";


// =========================
// AUTH PAGES
// =========================

import ResetPassword from "./ResetPassword/ResetPassword";

import Sign from "./pages/Login/sign";

import Registration from "./pages/Registration/Registration";

import ForgotPassword from "./pages/forgotPassword/forgotPassword";


// =========================
// PROTECTED ROUTE
// =========================

function ProtectedRoute({ children }) {

  const token = localStorage.getItem("token");


  if (!token) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }


  return children;

}


// =========================
// APP
// =========================

function App() {

  return (

    <BrowserRouter>

      <Routes>


        {/* ========================= */}
        {/* DEFAULT */}
        {/* ========================= */}

        <Route
          path="/"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />


        {/* ========================= */}
        {/* PUBLIC ROUTES */}
        {/* ========================= */}


        {/* LOGIN */}

        <Route
          path="/login"
          element={<Sign />}
        />


        {/* REGISTER */}

        <Route
          path="/register"
          element={<Registration />}
        />


        {/* FORGOT PASSWORD */}

            <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />
        
        {/* ========================= */}
        {/* RESET PASSWORD */}
        {/* ========================= */}
              <Route
        path="/reset-password"
        element={<ResetPassword />}
      />


        {/* ========================= */}
        {/* PROTECTED APPLICATION */}
        {/* ========================= */}

        <Route
          element={

            <ProtectedRoute>

              <MainLayout />

            </ProtectedRoute>

          }
        >


          {/* DASHBOARD */}

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />


          {/* EMPLOYEES */}

          <Route
            path="/employees"
            element={<Employes />}
          />


          {/* ATTENDANCE */}

          <Route
            path="/attendance"
            element={<Attendance />}
          />


          {/* LEAVE MANAGEMENT */}

          <Route
            path="/leave-management"
            element={<LeaveManagement />}
          />


          {/* PROJECTS */}

          <Route
            path="/projects"
            element={<Projects />}
          />


          {/* SETTINGS */}

          <Route
            path="/settings"
            element={<Settings />}
          />


          {/* PROFILE */}

          <Route
            path="/profile"
            element={<Profile />}
          />


        </Route>


        {/* ========================= */}
        {/* INVALID ROUTE */}
        {/* ========================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />


      </Routes>

    </BrowserRouter>

  );

}


export default App;