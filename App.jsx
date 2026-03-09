
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Budget from "./pages/Budget";
import Guestlist from "./pages/Guestlist";
import Tasks from "./pages/Tasks";
import Savedvendors from "./pages/Savedvendors";
import Marketplace from "./pages/Marketplace";
import Venues from "./pages/Venues";
import Photographers from "./pages/Photographers";
import Caterers from "./pages/Caterers";
import Planners from "./pages/Planners";
import Vendordetail from "./pages/Vendordetail";
import Aibot from "./pages/Aibot";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import Coupleprofile from "./pages/Coupleprofile";
import Vendorprofile from "./pages/Vendorprofile";
import Admin from "./pages/Admin";
import Adminusers from "./pages/Adminusers";
import Adminvendors from "./pages/Adminvendors";
import Adminreports from "./pages/Adminreports";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/budget" element={<Budget />} />
      <Route path="/dashboard/guestlist" element={<Guestlist />} />
      <Route path="/dashboard/tasks" element={<Tasks />} />
      <Route path="/dashboard/vendors" element={<Savedvendors />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/marketplace/venues" element={<Venues />} />
      <Route path="/marketplace/photographers" element={<Photographers />} />
      <Route path="/marketplace/caterers" element={<Caterers />} />
      <Route path="/marketplace/planners" element={<Planners />} />
      <Route path="/marketplace/vendors/:vendor_id" element={<Vendordetail />} />
      <Route path="/ai-bot" element={<Aibot />} />
      <Route path="/messages" element={<Messages />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/couple" element={<Coupleprofile />} />
      <Route path="/profile/vendor" element={<Vendorprofile />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/admin/users" element={<Adminusers />} />
      <Route path="/admin/vendors" element={<Adminvendors />} />
      <Route path="/admin/reports" element={<Adminreports />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
