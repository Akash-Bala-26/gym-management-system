import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import CircleRoundedIcon from "@mui/icons-material/CircleRounded";

import Dashboard from "./Dashboards";
import ViewRegistered from "./ViewRegistered";
import PaymentHistory from "./PaymentHistory";
import ProfileDetails from "./ProfileDetails";
import Register from "./Register";

import "./Runningpage.css";

export default function Runningpage() {
  return (
    <div className="layout">

      {/* Top Bar */}
      <div className="topbar">
        <CircleRoundedIcon className="crc" fontSize="large" />
        <h1>Beast Forces</h1>
      </div>

      {/* Body */}
      <div className="body-container">

        {/* Sidebar */}
        <aside className="sidebar">
          <nav>
            <ul>
              <li>
                <NavLink to="/runningpage" end>
                  Dashboard
                </NavLink>
              </li>

              <li>
                <NavLink to="/runningpage/view">
                  View Registered
                </NavLink>
              </li>

              <li>
                <NavLink to="/runningpage/payments">
                  Payment History
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="logout">
            <NavLink to="/" className="lok">
              Logout
            </NavLink>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="view" element={<ViewRegistered />} />
            <Route path="payments" element={<PaymentHistory />} />
            <Route path="profile" element={<ProfileDetails />} />
            <Route path="reg" element={<Register />} />
          </Routes>
        </main>

      </div>
    </div>
  );
}