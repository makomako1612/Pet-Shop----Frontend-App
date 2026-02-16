import React from "react";
import Router from "./router/Router";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./layout/Layout";
import AnimalsPage from "./pages/AnimalsPage";
import CategoriesPage from "./pages/CategoriesPage";


function App() {
  return <Router />;
}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/animals" />} />
          <Route path="animals" element={<AnimalsPage />} />
          <Route path="categories" element={<CategoriesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

