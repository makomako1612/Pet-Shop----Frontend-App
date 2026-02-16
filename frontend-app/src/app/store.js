import { configureStore } from "@reduxjs/toolkit";

import animalsReducer from "../features/animals/animalsSlice";
import categoriesReducer from "../features/categories/categoriesSlice";
import animalCategoryReducer from "../features/relations/animalCategorySlice";

export const store = configureStore({
  reducer: {
    animals: animalsReducer,
    categories: categoriesReducer,
    animalCategory: animalCategoryReducer,
  },
});

export default store;
