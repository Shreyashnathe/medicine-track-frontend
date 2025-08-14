import "./App.css";
import React from "react";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import MedicineList from "./components/MedicineList";
import MedicineForm from "./components/MedicineForm";
import MedicineSearch from "./components/MedicineSearch";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Medicine Tracking Routes */}
        <Route path="/medicines/dashboard" element={<Dashboard />} />
        <Route path="/medicines" element={<MedicineList />} />
        <Route path="/medicines/:type" element={<MedicineList />} />
        <Route path="/medicines/add" element={<MedicineForm />} />
        <Route path="/medicines/edit/:id" element={<MedicineForm />} />
        <Route path="/medicines/search" element={<MedicineSearch />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
