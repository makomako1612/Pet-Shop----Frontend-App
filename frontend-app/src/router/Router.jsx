import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "../layout/Layout";
import AnimalsPage from "../pages/AnimalsPage";
import CategoriesPage from "../pages/CategoriesPage";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Default redirect */}
          <Route index element={<Navigate to="/animals" replace />} />

          {/* Animals */}
          <Route path="animals" element={<AnimalsPage />} />

          {/* Categories */}
          <Route path="categories" element={<CategoriesPage />} />

          {/* 404 fallback */}
          <Route path="*" element={<Navigate to="/animals" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
