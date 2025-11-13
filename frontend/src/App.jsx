import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import HomePage from "./pages/HomePage";
import { Register } from "./pages/Register";
import CreateListing from "./pages/CreateListing";
import VendorDashboard from "./pages/Dashboards/VendorDashboard";
import CustomerDashboard from "./pages/Dashboards/CustomerDashboard";
import ShowListings from "./pages/ShowListings";
import { SocketContext } from "./context/SocketContext";
import ChildComponent from "./ChildComponent";
import { socket } from "./socket";
import ChatInterface from "./pages/ChatInterface";

const App = () => {
  return (
    <>
      <SocketContext.Provider value={socket}>
        <Routes>
          <Route exact path="/" element={<HomePage />} />
          <Route exact path="/login" element={<Login />} />
          <Route exact path="/register" element={<Register />} />
          <Route exact path="/vendorDashboard" element={<VendorDashboard />} />
          <Route exact path="/createListing" element={<CreateListing />} />
          <Route
            exact
            path="/customerDashboard"
            element={<CustomerDashboard />}
          />
          <Route exact path="/ShowListings" element={<ShowListings />} />
          <Route exact path="/chat" element={<ChatInterface />} />
        </Routes>
      </SocketContext.Provider>
    </>
  );
};

export default App;
