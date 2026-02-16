import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import styled from "styled-components";

import { fetchCategories } from "../features/categories/categoriesSlice";
import CategoryForm from "../features/categories/CategoryForm";
import CategoriesList from "../features/categories/CategoriesList";

const Container = styled.div`
  padding: 30px;
`;

const Title = styled.h1`
  margin-bottom: 20px;
  font-size: 28px;
  font-weight: 600;
`;

const CategoriesPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <Container>
      <Title>Categories Management</Title>

      {/* Add / Edit Form */}
      <CategoryForm />

      {/* Categories Table */}
      <CategoriesList />
    </Container>
  );
};

export default CategoriesPage;
