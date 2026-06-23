// AppRouter.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import PropTypes from "prop-types";
import MyPets from "../pages/MyPets";
import Temperature from "../pages/Temperature";
import DashboardLayout from "../pages/DashboardLayout";
import Settings from "../pages/Settings";
import Reports from "../pages/Reports";
import Rewards from "../pages/Rewards";
import AddDevices from "../pages/AddDevices";
import Door from "../pages/Door";
import Ball from "../pages/Ball";
import Agua from "../pages/Agua";
import Communication from "../pages/Communication";
import Feeder from "../pages/Feeder";
import RegisterPage from "../pages/RegisterPage";
import Forgot from "../pages/forgot";

function PrivateRoute({ children }) {
  const { user } = useAuth();
  console.log(user);
  console.log("USER:", user);
  console.log("TYPE:", typeof user);
  return user ? children : <Navigate to="/" replace />;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />
          <Route path="/mascotas" element={<MyPets />} />
          <Route path="/ajustes" element={<Settings />} />
          <Route path="/reportes" element={<Reports />} />
          <Route path="/reward_dispenser" element={<Rewards />} />
          <Route path="/Agregar_Dispositivo" element={<AddDevices />} />
          <Route path="/smart_door" element={<Door />} />
          <Route path="/ball_launcher" element={<Ball />} />
          <Route path="/water_dispenser" element={<Agua />} />
          <Route path="/temperature_sensor" element={<Temperature />} />
          <Route path="/pet_communicator" element={<Communication />} />
          <Route path="/food_dispenser" element={<Feeder />} />
          

        </Route>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot" element={<Forgot />} />
      </Routes>
    </BrowserRouter>
  );
}

PrivateRoute.propTypes = {
  children: PropTypes.node.isRequired,
};
